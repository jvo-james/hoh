import { db, FieldValue } from './firebase.mjs';
import { adjustInventory } from './inventory.mjs';

/**
 * Releases stock and discount reservations for a pending order once.
 * The transaction guards against duplicate release calls.
 */
export async function releaseOrderReservations(reference, reason = 'released') {
  if (!db) throw new Error('Firebase is not configured.');
  const pendingRef = db.collection('pendingOrders').doc(String(reference));
  return db.runTransaction(async tx => {
    const pendingSnap = await tx.get(pendingRef);
    if (!pendingSnap.exists) return { released: false, reason: 'order_not_found' };
    const pending = pendingSnap.data() || {};
    if (pending.stockReservationsReleased === true && pending.discountReservationReleased === true) {
      return { released: false, reason: 'already_released' };
    }

    const items = Array.isArray(pending.items) ? pending.items : [];
    const quantities = new Map();
    for (const item of items) {
      if (!item?.id) continue;
      quantities.set(item.id, (quantities.get(item.id) || 0) + Math.max(0, Number(item.quantity || 0)));
    }
    const productRefs = [...quantities.keys()].map(id => db.collection('products').doc(id));
    const productSnaps = await Promise.all(productRefs.map(ref => tx.get(ref)));
    productSnaps.forEach(snap => {
      if (!snap.exists) return;
      const quantity = quantities.get(snap.id);
      const update = adjustInventory(snap.data(), [{ quantity }], 'release');
      if (Object.keys(update).length) tx.update(snap.ref, { ...update, updatedAt: FieldValue.serverTimestamp() });
    });

    if (pending.discountCode && pending.discountReserved && !pending.discountReservationReleased) {
      const discountRef = db.collection('discounts').doc(String(pending.discountCode));
      const discountSnap = await tx.get(discountRef);
      if (discountSnap.exists) {
        const reservedUses = Math.max(0, Number(discountSnap.data().reservedUses || 0) - 1);
        tx.update(discountRef, { reservedUses, updatedAt: FieldValue.serverTimestamp() });
      }
    }
    tx.update(pendingRef, {
      stockReservationsReleased: true,
      discountReservationReleased: true,
      reservationReleaseReason: String(reason),
      reservationsReleasedAt: FieldValue.serverTimestamp()
    });
    return { released: true };
  });
}
