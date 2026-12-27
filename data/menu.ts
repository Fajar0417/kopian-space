export type MenuItem = {
  id: number;
  name: string;
  category: "Coffee" | "Non Coffee" | "Food";
  description: string;
  price: string;
  image: string;
  favorite?: boolean;
  soldOut?: boolean;
};

// DATA CONTOH: ganti nama, deskripsi, foto, dan harga dengan menu resmi cafe.
export const menuItems: MenuItem[] = [
  { id: 1, name: "Caffe Latte", category: "Coffee", description: "Espresso dan susu dengan tekstur lembut.", price: "Rp 28.000", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85", favorite: true },
  { id: 2, name: "Iced Coffee", category: "Coffee", description: "Kopi dingin dengan rasa yang seimbang.", price: "Rp 30.000", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85", favorite: true },
  { id: 3, name: "Matcha Latte", category: "Non Coffee", description: "Matcha creamy dengan susu.", price: "Rp 32.000", image: "https://images.unsplash.com/photo-1515846943859-7b6c8a5f6d3b?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "Chocolate", category: "Non Coffee", description: "Minuman cokelat hangat atau dingin.", price: "Rp 27.000", image: "https://images.unsplash.com/photo-1542990253-0b8be8c7c8e8?auto=format&fit=crop&w=900&q=85" },
  { id: 5, name: "Toast", category: "Food", description: "Roti panggang untuk teman minum kopi.", price: "Rp 22.000", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85" },
  { id: 6, name: "Pastry", category: "Food", description: "Pilihan pastry untuk menemani waktu santai.", price: "Rp 25.000", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85" }
];
