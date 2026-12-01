
function checkStock(item) {
  if (!item || typeof item.name !== "string" || !item.name.trim()) {
    throw new Error("Product name is required");
  }

  if (!Number.isInteger(item.stock) || item.stock < 0) {
    throw new Error("Stock must be a non-negative integer");
  }

  if (!Number.isInteger(item.threshold) || item.threshold < 1) {
    throw new Error("Threshold must be a positive integer");
  }

  if (typeof item.supplier !== "string" || !item.supplier.trim()) {
    throw new Error("Supplier name is required");
  }

  const needsReplenishment = item.stock < item.threshold;

  return {
    product: item.name,
    currentStock: item.stock,
    threshold: item.threshold,
    supplier: item.supplier,
    needsReplenishment,
    suggestedOrder: needsReplenishment
      ? item.threshold - item.stock
      : 0,
  };
}

function getReplenishmentAlerts(items) {
  if (!Array.isArray(items)) {
    throw new Error("Inventory must be an array");
  }

  return items
    .map(checkStock)
    .filter((item) => item.needsReplenishment);
}

module.exports = { checkStock, getReplenishmentAlerts };
