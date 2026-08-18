import React, { useState } from 'react';
import { 
  X, 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye, 
  EyeOff, 
  SlidersHorizontal, 
  Package, 
  FolderTree, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  RefreshCw, 
  Check, 
  Sparkles,
  Zap,
  Filter,
  ShieldCheck,
  Save,
  Tag,
  CreditCard
} from 'lucide-react';
import { Category, Order, OrderStatus, Product, User } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  categories: Category[];
  orders: Order[];
  users: User[];
  onSaveProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onSaveCategory: (category: Category) => void;
  onDeleteCategory: (categoryId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onToggleUserStatus: (userId: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  products,
  categories,
  orders,
  users,
  onSaveProduct,
  onDeleteProduct,
  onSaveCategory,
  onDeleteCategory,
  onUpdateOrderStatus,
  onToggleUserStatus
}) => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'categories' | 'orders' | 'users'>('products');

  // Search & Filters for Products Table
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');
  const [productStatusFilter, setProductStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  // Product Add/Edit Form State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);

  // Category Add/Edit Form State
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);

  // Search for Orders Table
  const [orderSearch, setOrderSearch] = useState('');

  if (!isOpen) return null;

  // Filtered Products
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.brand.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(productSearch.toLowerCase());
    const matchesCategory = productCategoryFilter === 'all' || p.category === productCategoryFilter;
    const matchesStatus = productStatusFilter === 'all' || 
      (productStatusFilter === 'active' && p.isActive !== false) ||
      (productStatusFilter === 'inactive' && p.isActive === false);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Filtered Orders
  const filteredOrders = orders.filter(o =>
    o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.trackingNumber.toLowerCase().includes(orderSearch.toLowerCase())
  );

  // Form submit for Product
  const handleProductFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const orig = editingProduct.originalPrice || editingProduct.price;
    const disc = orig > editingProduct.price ? Math.round(((orig - editingProduct.price) / orig) * 100) : 0;
    onSaveProduct({
      ...editingProduct,
      discount: disc
    });
    setEditingProduct(null);
    setIsCreatingProduct(false);
  };

  // Form submit for Category
  const handleCategoryFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    onSaveCategory(editingCategory);
    setEditingCategory(null);
    setIsCreatingCategory(false);
  };

  const handleStartNewProduct = () => {
    setEditingProduct({
      id: `prod-${Date.now()}`,
      sku: `PUR-${Math.floor(1000 + Math.random() * 9000)}`,
      title: '',
      brand: '',
      category: categories[0]?.id || 'mobiles',
      originalPrice: 29999,
      price: 24999,
      discount: 17,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80',
      description: 'Brand new high quality verified merchandise.',
      rating: 4.8,
      reviewsCount: 120,
      stock: 50,
      isActive: true,
      isFeatured: false,
      isTrending: true,
      isExpress: true,
      tags: ['New', 'Trending'],
      specifications: {
        'Condition': 'Brand New 100% Genuine Sealed Pack',
        'Warranty': '1 Year Brand Manufacturer Warranty'
      },
      seller: {
        name: 'Purchase Official Retail Hub',
        rating: 4.9,
        deliveryDays: 1
      },
      variants: [
        {
          id: 'v1',
          name: 'Color',
          options: ['Space Gray', 'Silver', 'Obsidian Black'],
          selected: 'Space Gray'
        }
      ],
      reviews: []
    });
    setIsCreatingProduct(true);
  };

  const handleStartNewCategory = () => {
    setEditingCategory({
      id: `cat-${Date.now()}`,
      name: '',
      iconName: 'ShoppingBag',
      description: 'Catalog department category.'
    });
    setIsCreatingCategory(true);
  };

  const totalRevenue = orders.reduce((acc, order) => acc + (order.totalAmount || 0), 0);
  const totalOriginalMrpValue = orders.reduce((acc, order) => {
    const origSum = order.items.reduce((sum, i) => sum + (i.product.originalPrice || i.product.price) * i.quantity, 0);
    return acc + origSum;
  }, 0);
  const totalSavings = totalOriginalMrpValue > totalRevenue ? totalOriginalMrpValue - totalRevenue : 0;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[95vh] overflow-hidden flex flex-col border border-purple-200 shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-purple-950 text-white flex items-center justify-between border-b border-purple-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-800 flex items-center justify-center border border-purple-700">
              <SlidersHorizontal className="w-5 h-5 text-purple-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black tracking-tight">Purchase Admin Control Portal</h2>
                <span className="bg-purple-800 text-purple-200 text-[10px] font-black px-2 py-0.5 rounded-full border border-purple-700">
                  ROOT ADMIN
                </span>
              </div>
              <p className="text-xs text-purple-300">Manage products, pricing, inventory, categories, customer orders & users</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-purple-200 hover:text-white rounded-xl hover:bg-purple-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 bg-purple-900/60 p-2 overflow-x-auto border-b border-purple-800 text-xs font-black text-purple-200 scrollbar-none">
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition shrink-0 ${activeTab === 'products' ? 'bg-purple-600 text-white shadow-md' : 'hover:bg-purple-800/60'}`}
          >
            <Package className="w-4 h-4" />
            <span>Products Catalog ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition shrink-0 ${activeTab === 'categories' ? 'bg-purple-600 text-white shadow-md' : 'hover:bg-purple-800/60'}`}
          >
            <FolderTree className="w-4 h-4" />
            <span>Categories ({categories.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition shrink-0 ${activeTab === 'orders' ? 'bg-purple-600 text-white shadow-md' : 'hover:bg-purple-800/60'}`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Customer Orders ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition shrink-0 ${activeTab === 'users' ? 'bg-purple-600 text-white shadow-md' : 'hover:bg-purple-800/60'}`}
          >
            <Users className="w-4 h-4" />
            <span>Users & Roles ({users.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition shrink-0 ${activeTab === 'analytics' ? 'bg-purple-600 text-white shadow-md' : 'hover:bg-purple-800/60'}`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Store Analytics</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50">

          {/* TAB 1: PRODUCTS MANAGEMENT TABLE */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              {/* Top Filter & Action Bar */}
              <div className="bg-white p-4 rounded-2xl border border-purple-100 shadow-2xs flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[280px]">
                  {/* Search Input */}
                  <div className="relative flex-1 min-w-[180px]">
                    <input
                      type="text"
                      placeholder="Search title, brand, SKU..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className="w-full bg-purple-50/50 border border-purple-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <Search className="w-4 h-4 text-purple-400 absolute left-3 top-2.5" />
                  </div>

                  {/* Category Filter */}
                  <select
                    value={productCategoryFilter}
                    onChange={(e) => setProductCategoryFilter(e.target.value)}
                    className="bg-purple-50/50 border border-purple-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none"
                  >
                    <option value="all">All Categories</option>
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>

                  {/* Status Filter */}
                  <select
                    value={productStatusFilter}
                    onChange={(e) => setProductStatusFilter(e.target.value as any)}
                    className="bg-purple-50/50 border border-purple-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active Only</option>
                    <option value="inactive">Inactive Only</option>
                  </select>
                </div>

                <button
                  onClick={handleStartNewProduct}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-black text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
              </div>

              {/* Product Edit / Add Modal Form */}
              {(isCreatingProduct || editingProduct) && editingProduct && (
                <div className="bg-white border-2 border-purple-400 rounded-3xl p-5 shadow-xl space-y-4 animate-in fade-in">
                  <div className="flex items-center justify-between pb-2 border-b border-purple-100">
                    <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-purple-600" />
                      <span>{isCreatingProduct ? 'Add New Product to Catalog' : `Edit Product: ${editingProduct.title}`}</span>
                    </h3>
                    <button
                      onClick={() => { setEditingProduct(null); setIsCreatingProduct(false); }}
                      className="p-1 text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handleProductFormSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Product Title</label>
                      <input
                        type="text"
                        value={editingProduct.title}
                        onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                        className="w-full bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                        required
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Brand Name</label>
                      <input
                        type="text"
                        value={editingProduct.brand}
                        onChange={(e) => setEditingProduct({ ...editingProduct, brand: e.target.value })}
                        className="w-full bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                        required
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Category</label>
                      <select
                        value={editingProduct.category}
                        onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                        className="w-full bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      >
                        {categories.map(c => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Selling Price (₹)</label>
                      <input
                        type="number"
                        value={editingProduct.price}
                        onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                        className="w-full bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                        required
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Original MRP (₹ crossed out)</label>
                      <input
                        type="number"
                        value={editingProduct.originalPrice}
                        onChange={(e) => setEditingProduct({ ...editingProduct, originalPrice: Number(e.target.value) })}
                        className="w-full bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Inventory Units in Stock</label>
                      <input
                        type="number"
                        value={editingProduct.stock}
                        onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                        className="w-full bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Product SKU Code</label>
                      <input
                        type="text"
                        value={editingProduct.sku}
                        onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                        className="w-full bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="font-bold text-slate-700 block mb-1">Image URL</label>
                      <input
                        type="text"
                        value={editingProduct.image}
                        onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                        className="w-full bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                        required
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <label className="font-bold text-slate-700 block mb-1">Product Description</label>
                      <textarea
                        value={editingProduct.description}
                        onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                        rows={2}
                        className="w-full bg-slate-50 border border-purple-200 rounded-xl p-3 text-slate-900"
                        required
                      />
                    </div>

                    <div className="sm:col-span-3 flex flex-wrap gap-4 pt-1">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingProduct.isActive !== false}
                          onChange={(e) => setEditingProduct({ ...editingProduct, isActive: e.target.checked })}
                          className="rounded text-purple-600 focus:ring-purple-500"
                        />
                        <span className="font-bold text-slate-800">Is Active (Visible in Store)</span>
                      </label>

                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingProduct.isFeatured || false}
                          onChange={(e) => setEditingProduct({ ...editingProduct, isFeatured: e.target.checked })}
                          className="rounded text-purple-600 focus:ring-purple-500"
                        />
                        <span className="font-bold text-slate-800">Featured on Homepage</span>
                      </label>

                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingProduct.isTrending || false}
                          onChange={(e) => setEditingProduct({ ...editingProduct, isTrending: e.target.checked })}
                          className="rounded text-purple-600 focus:ring-purple-500"
                        />
                        <span className="font-bold text-slate-800">Trending Deal</span>
                      </label>

                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingProduct.isRefurbished || false}
                          onChange={(e) => setEditingProduct({ ...editingProduct, isRefurbished: e.target.checked })}
                          className="rounded text-purple-600 focus:ring-purple-500"
                        />
                        <span className="font-bold text-slate-800">Certified Refurbished Badge</span>
                      </label>
                    </div>

                    <div className="sm:col-span-3 flex justify-end gap-2 pt-2 border-t border-purple-100">
                      <button
                        type="button"
                        onClick={() => { setEditingProduct(null); setIsCreatingProduct(false); }}
                        className="px-4 py-2 rounded-xl font-bold text-slate-600 hover:bg-slate-100"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-purple-600 hover:bg-purple-700 text-white font-black px-6 py-2 rounded-xl shadow-md flex items-center gap-1.5"
                      >
                        <Save className="w-4 h-4" />
                        <span>Save Product</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Products Data Table */}
              <div className="bg-white rounded-3xl border border-purple-100 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-purple-50/80 border-b border-purple-100 text-purple-950 font-black uppercase text-[10px] tracking-wider">
                      <tr>
                        <th className="p-3.5">Product</th>
                        <th className="p-3.5">Category</th>
                        <th className="p-3.5">Price</th>
                        <th className="p-3.5">Original MRP</th>
                        <th className="p-3.5">Discount</th>
                        <th className="p-3.5">Stock</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-50">
                      {filteredProducts.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="p-8 text-center text-slate-400 font-semibold">
                            No products match your filter criteria.
                          </td>
                        </tr>
                      ) : (
                        filteredProducts.map(p => (
                          <tr key={p.id} className="hover:bg-purple-50/40 transition">
                            <td className="p-3.5 flex items-center gap-3">
                              <img src={p.image} alt={p.title} className="w-10 h-10 object-contain rounded-lg border border-purple-100 bg-white p-0.5 shrink-0" />
                              <div className="min-w-0 max-w-xs">
                                <div className="font-black text-slate-900 truncate">{p.title}</div>
                                <div className="text-[10px] text-purple-700 font-extrabold">{p.brand} • SKU: {p.sku}</div>
                              </div>
                            </td>

                            <td className="p-3.5 font-bold text-slate-700 capitalize">{p.category}</td>
                            
                            <td className="p-3.5 font-black text-slate-900">
                              ₹{p.price.toLocaleString('en-IN')}
                            </td>

                            <td className="p-3.5 font-bold text-slate-400 line-through">
                              ₹{p.originalPrice.toLocaleString('en-IN')}
                            </td>

                            <td className="p-3.5">
                              {p.discount > 0 ? (
                                <span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded text-[10px]">
                                  {p.discount}% off
                                </span>
                              ) : (
                                <span className="text-slate-400">-</span>
                              )}
                            </td>

                            <td className="p-3.5 font-bold text-slate-800">
                              <span className={p.stock < 10 ? 'text-red-600 font-black' : ''}>
                                {p.stock} units
                              </span>
                            </td>

                            <td className="p-3.5">
                              <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                                p.isActive !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                              }`}>
                                {p.isActive !== false ? 'Active' : 'Inactive'}
                              </span>
                            </td>

                            <td className="p-3.5 text-right space-x-1.5 shrink-0">
                              <button
                                onClick={() => {
                                  onSaveProduct({ ...p, isActive: p.isActive === false ? true : false });
                                }}
                                className="p-1.5 text-slate-500 hover:text-purple-700 rounded-lg hover:bg-purple-50 transition"
                                title={p.isActive !== false ? 'Deactivate' : 'Activate'}
                              >
                                {p.isActive !== false ? <Eye className="w-4 h-4 text-emerald-600" /> : <EyeOff className="w-4 h-4 text-slate-400" />}
                              </button>

                              <button
                                onClick={() => { setEditingProduct(p); setIsCreatingProduct(false); }}
                                className="p-1.5 text-purple-600 hover:text-purple-800 rounded-lg hover:bg-purple-50 transition"
                                title="Edit Product"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>

                              <button
                                onClick={() => onDeleteProduct(p.id)}
                                className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition"
                                title="Delete Product"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CATEGORIES MANAGEMENT */}
          {activeTab === 'categories' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-purple-100">
                <div>
                  <h3 className="text-sm font-black text-slate-900">Manage Catalog Categories</h3>
                  <p className="text-xs text-slate-500">Configure marketplace departments and icons</p>
                </div>
                <button
                  onClick={handleStartNewCategory}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Category</span>
                </button>
              </div>

              {/* Category Add/Edit Form */}
              {(isCreatingCategory || editingCategory) && editingCategory && (
                <form onSubmit={handleCategoryFormSubmit} className="bg-white border-2 border-purple-400 p-4 rounded-2xl space-y-3 text-xs">
                  <h4 className="font-black text-slate-900">{isCreatingCategory ? 'New Category' : 'Edit Category'}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Category Name (e.g. Gaming & VR)"
                      value={editingCategory.name}
                      onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                      className="bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Icon Name (e.g. Smartphone, Watch, Shirt)"
                      value={editingCategory.iconName}
                      onChange={(e) => setEditingCategory({ ...editingCategory, iconName: e.target.value })}
                      className="bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Short Description"
                      value={editingCategory.description || ''}
                      onChange={(e) => setEditingCategory({ ...editingCategory, description: e.target.value })}
                      className="bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => { setEditingCategory(null); setIsCreatingCategory(false); }}
                      className="px-3 py-1.5 rounded-xl font-bold text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-1.5 rounded-xl"
                    >
                      Save Category
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {categories.map(cat => (
                  <div key={cat.id} className="bg-white p-4 rounded-2xl border border-purple-100 flex items-center justify-between shadow-2xs">
                    <div>
                      <div className="font-black text-slate-900 text-xs">{cat.name}</div>
                      <div className="text-[10px] text-purple-700 font-semibold">Icon: {cat.iconName}</div>
                      <p className="text-[11px] text-slate-500 mt-1">{cat.description}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => { setEditingCategory(cat); setIsCreatingCategory(false); }}
                        className="p-1.5 text-purple-600 hover:bg-purple-50 rounded-lg"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteCategory(cat.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOMER ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-2xl border border-purple-100 shadow-2xs flex items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <input
                    type="text"
                    placeholder="Search orders by customer or ID..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    className="w-full bg-purple-50/50 border border-purple-200 rounded-xl pl-9 pr-3 py-2 text-xs font-bold text-slate-900 focus:outline-none"
                  />
                  <Search className="w-4 h-4 text-purple-400 absolute left-3 top-2.5" />
                </div>
                <span className="text-xs font-bold text-slate-500">
                  {filteredOrders.length} total orders placed
                </span>
              </div>

              <div className="bg-white rounded-3xl border border-purple-100 shadow-xs overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-purple-50/80 border-b border-purple-100 text-purple-950 font-black uppercase text-[10px]">
                    <tr>
                      <th className="p-3.5">Order ID</th>
                      <th className="p-3.5">Customer</th>
                      <th className="p-3.5">Items</th>
                      <th className="p-3.5">Total Amount</th>
                      <th className="p-3.5">Payment Method</th>
                      <th className="p-3.5">Logistics Status</th>
                      <th className="p-3.5 text-right">Update Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-50">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-400">No orders found.</td>
                      </tr>
                    ) : (
                      filteredOrders.map(order => (
                        <tr key={order.id} className="hover:bg-purple-50/40">
                          <td className="p-3.5 font-black text-slate-900">
                            <div>{order.id}</div>
                            <div className="text-[10px] text-slate-400 font-mono">{order.date}</div>
                          </td>
                          <td className="p-3.5">
                            <div className="font-bold text-slate-900">{order.customerName}</div>
                            <div className="text-[10px] text-slate-500">{order.shippingAddress.city}</div>
                          </td>
                          <td className="p-3.5 font-bold text-slate-700">
                            {order.items.length} product(s)
                          </td>
                          <td className="p-3.5 font-black text-slate-900">
                            ₹{order.totalAmount.toLocaleString('en-IN')}
                          </td>
                          <td className="p-3.5 font-bold text-purple-700">
                            {order.paymentMethod ? order.paymentMethod.toUpperCase() : 'UPI'}
                          </td>
                          <td className="p-3.5">
                            <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                              order.orderStatus === 'delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-purple-100 text-purple-900'
                            }`}>
                              {order.orderStatus.replace(/_/g, ' ')}
                            </span>
                          </td>
                          <td className="p-3.5 text-right">
                            <select
                              value={order.orderStatus}
                              onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as OrderStatus)}
                              className="bg-purple-50 border border-purple-200 rounded-xl px-2 py-1 text-[11px] font-bold text-slate-900"
                            >
                              <option value="placed">Placed</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="out_for_delivery">Out for Delivery</option>
                              <option value="delivered">Delivered</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: USERS & ROLES */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="bg-white rounded-3xl border border-purple-100 shadow-xs overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-purple-50/80 border-b border-purple-100 text-purple-950 font-black uppercase text-[10px]">
                    <tr>
                      <th className="p-3.5">User</th>
                      <th className="p-3.5">Email</th>
                      <th className="p-3.5">Role</th>
                      <th className="p-3.5">Joined Date</th>
                      <th className="p-3.5">Account Status</th>
                      <th className="p-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-50">
                    {users.map(u => (
                      <tr key={u.id} className="hover:bg-purple-50/40">
                        <td className="p-3.5 flex items-center gap-2.5">
                          <img src={u.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200'} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                          <span className="font-bold text-slate-900">{u.name}</span>
                        </td>
                        <td className="p-3.5 font-medium text-slate-600">{u.email}</td>
                        <td className="p-3.5">
                          <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                            u.role === 'admin' ? 'bg-purple-200 text-purple-900' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="p-3.5 text-slate-500">{u.createdAt}</td>
                        <td className="p-3.5">
                          <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                            u.isEnabled ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {u.isEnabled ? 'Active' : 'Disabled'}
                          </span>
                        </td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => onToggleUserStatus(u.id)}
                            className="text-[11px] font-bold text-purple-700 hover:underline"
                          >
                            {u.isEnabled ? 'Disable Access' : 'Enable Access'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-3xl border border-purple-100 shadow-2xs space-y-1">
                  <div className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">Gross Merchandise Value</div>
                  <div className="text-2xl font-black text-slate-900">₹{totalRevenue.toLocaleString('en-IN')}</div>
                  <div className="text-[11px] text-emerald-600 font-semibold">Total orders volume</div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-purple-100 shadow-2xs space-y-1">
                  <div className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">Total Customer Savings</div>
                  <div className="text-2xl font-black text-slate-900">₹{totalSavings.toLocaleString('en-IN')}</div>
                  <div className="text-[11px] text-emerald-600 font-semibold">Discounts & coupons applied</div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-purple-100 shadow-2xs space-y-1">
                  <div className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">Active Catalog Products</div>
                  <div className="text-2xl font-black text-slate-900">{products.filter(p => p.isActive !== false).length}</div>
                  <div className="text-[11px] text-slate-500 font-semibold">Across {categories.length} departments</div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-purple-100 shadow-2xs space-y-1">
                  <div className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">Total Orders Placed</div>
                  <div className="text-2xl font-black text-slate-900">{orders.length}</div>
                  <div className="text-[11px] text-purple-600 font-semibold">Processed with real payments</div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
