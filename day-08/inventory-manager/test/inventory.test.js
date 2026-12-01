
const test = require("node:test");
const assert = require("node:assert/strict");

const {
  checkStock,
  getReplenishmentAlerts,
} = require("../src/inventory");

test("alerts when stock is below threshold", () => {
  const result = checkStock({
    name: "Laptop",
    stock: 3,
    threshold: 5,
    supplier: "ABC Suppliers",
  });

  assert.equal(result.needsReplenishment, true);
  assert.equal(result.suggestedOrder, 2);
});

test("does not alert when stock is above threshold", () => {
  const result = checkStock({
    name: "Mouse",
    stock: 10,
    threshold: 5,
    supplier: "XYZ Suppliers",
  });

  assert.equal(result.needsReplenishment, false);
  assert.equal(result.suggestedOrder, 0);
});

test("does not alert when stock exactly equals threshold", () => {
  const result = checkStock({
    name: "Keyboard",
    stock: 5,
    threshold: 5,
    supplier: "Tech Suppliers",
  });

  assert.equal(result.needsReplenishment, false);
  assert.equal(result.suggestedOrder, 0);
});

test("rejects negative stock", () => {
  assert.throws(
    () =>
      checkStock({
        name: "Monitor",
        stock: -1,
        threshold: 5,
        supplier: "Display Suppliers",
      }),
    /Stock must be a non-negative integer/
  );
});

test("returns only products that need replenishment", () => {
  const inventory = [
    {
      name: "Laptop",
      stock: 2,
      threshold: 5,
      supplier: "ABC Suppliers",
    },
    {
      name: "Mouse",
      stock: 10,
      threshold: 5,
      supplier: "XYZ Suppliers",
    },
  ];

  const alerts = getReplenishmentAlerts(inventory);

  assert.equal(alerts.length, 1);
  assert.equal(alerts[0].product, "Laptop");
});
