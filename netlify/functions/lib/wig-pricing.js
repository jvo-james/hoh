'use strict';

const pricing = require('../../../wig-pricing.json');

function isWigProduct(product) {
  return Boolean(product && (
    (Array.isArray(product.categories) && product.categories.includes('wigs')) ||
    String(product.category || '').toLowerCase() === 'wigs'
  ));
}

function getWigOptionGroups(product, selected = {}) {
  const densityValues = Object.keys(pricing.densities);
  const density = densityValues.includes(selected.Density) ? selected.Density : '200%';
  const densityConfig = pricing.densities[density];
  const oldOptions = Array.isArray(product?.options) ? product.options : [];
  const oldValue = (label) => oldOptions.find((option) => option.label === label)?.selected;
  const lace = densityConfig.laces.includes(selected['Lace size'])
    ? selected['Lace size']
    : densityConfig.laces.includes(oldValue('Lace size'))
      ? oldValue('Lace size')
      : densityConfig.laces[0];
  const profile = pricing.productProfiles?.[product.id] || 'otherTexture';
  const profileTable = densityConfig.profiles?.[profile] || densityConfig.profiles?.otherTexture;
  const availableLengths = densityConfig.lengths.filter((length) => Number.isFinite(profileTable?.[length]?.[lace]?.salePrice));
  const length = availableLengths.includes(selected.Length)
    ? selected.Length
    : availableLengths.includes(oldValue('Length'))
      ? oldValue('Length')
      : availableLengths[0];

  return [
    { label: 'Density', hint: 'Choose how full you want your unit', values: densityValues, selected: density },
    { label: 'Lace size', hint: 'Choose your lace size', values: densityConfig.laces, selected: lace },
    { label: 'Length', hint: 'Choose your length', values: availableLengths, selected: length }
  ];
}

function calculateWigPrice(product, options = {}) {
  if (!isWigProduct(product)) return null;
  const groups = getWigOptionGroups(product, options);
  const selected = Object.fromEntries(groups.map((group) => [group.label, options[group.label] || group.selected]));
  const densityConfig = pricing.densities[selected.Density];
  const profile = pricing.productProfiles?.[product.id] || 'otherTexture';
  const price = densityConfig?.profiles?.[profile]?.[selected.Length]?.[selected['Lace size']];
  if (!price || !Number.isFinite(price.salePrice)) return null;
  return { salePrice: price.salePrice, compareAtPrice: price.compareAtPrice };
}

module.exports = { pricing, isWigProduct, getWigOptionGroups, calculateWigPrice };
