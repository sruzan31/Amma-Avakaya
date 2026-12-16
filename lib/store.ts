import { create } from "zustand";
import { persist } from "zustand/middleware";

export type WeightOption = "250g" | "500g" | "1kg";

export interface CartItem {
  id: string;
  slug: string;
  nameEn: string;
  weight: WeightOption;
  price: number;
  quantity: number;
  color: string;
  category: string;
  image?: string;
}

export interface FlyTarget {
  id: number;
  x: number;
  y: number;
  color: string;
}

interface AppState {
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;

  cart: CartItem[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, "quantity">, origin?: { x: number; y: number }) => void;
  removeFromCart: (id: string, weight: WeightOption) => void;
  updateQuantity: (id: string, weight: WeightOption, delta: number) => void;
  clearCart: () => void;

  couponCode: string;
  discountPercent: number;
  applyCoupon: (code: string) => boolean;

  flyEvents: FlyTarget[];
  clearFlyEvent: (id: number) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      preloaderDone: false,
      setPreloaderDone: (done) => set({ preloaderDone: done }),

      cart: [],
      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),

      flyEvents: [],
      clearFlyEvent: (id) =>
        set((state) => ({
          flyEvents: state.flyEvents.filter((f) => f.id !== id),
        })),

      addToCart: (item, origin) => {
        set((state) => {
          const existing = state.cart.find(
            (c) => c.id === item.id && c.weight === item.weight
          );
          const nextCart = existing
            ? state.cart.map((c) =>
                c.id === item.id && c.weight === item.weight
                  ? { ...c, quantity: c.quantity + 1 }
                  : c
              )
            : [...state.cart, { ...item, quantity: 1 }];

          const nextFly = origin
            ? [
                ...state.flyEvents,
                {
                  id: Date.now() + Math.random(),
                  x: origin.x,
                  y: origin.y,
                  color: item.color,
                },
              ]
            : state.flyEvents;

          return {
            cart: nextCart,
            flyEvents: nextFly,
          };
        });
      },

      removeFromCart: (id, weight) =>
        set((state) => ({
          cart: state.cart.filter((c) => !(c.id === id && c.weight === weight)),
        })),

      updateQuantity: (id, weight, delta) =>
        set((state) => ({
          cart: state.cart
            .map((c) =>
              c.id === id && c.weight === weight
                ? { ...c, quantity: c.quantity + delta }
                : c
            )
            .filter((c) => c.quantity > 0),
        })),

      clearCart: () => set({ cart: [], couponCode: "", discountPercent: 0 }),

      couponCode: "",
      discountPercent: 0,
      applyCoupon: (code) => {
        const clean = code.trim().toUpperCase();
        if (clean === "AMMA10" || clean === "AVAKAYA10") {
          set({ couponCode: clean, discountPercent: 10 });
          return true;
        }
        if (clean === "UGADI15" || clean === "SANKRANTI15") {
          set({ couponCode: clean, discountPercent: 15 });
          return true;
        }
        return false;
      },
    }),
    {
      name: "amma-avakaya-storage",
      partialize: (state) => ({
        cart: state.cart,
        couponCode: state.couponCode,
        discountPercent: state.discountPercent,
      }),
    }
  )
);
