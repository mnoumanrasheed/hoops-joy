export type CartItem = {
  code: string;
  slug: string;
  title: string;
  quantity: number;
  choices: Record<string, string>;
};
export function readCart(): CartItem[] {
  try {
    const v = JSON.parse(localStorage.getItem('hj_cart_v1') || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
export function saveCart(items: CartItem[]) {
  localStorage.setItem('hj_cart_v1', JSON.stringify(items));
  window.dispatchEvent(new Event('hj-cart'));
}
export function addCart(item: CartItem) {
  const items = readCart();
  const key = JSON.stringify([item.code, item.choices]);
  const index = items.findIndex((i) => JSON.stringify([i.code, i.choices]) === key);
  if (index >= 0) items[index].quantity += item.quantity;
  else items.push(item);
  saveCart(items);
}
