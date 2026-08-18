import React, { useState } from 'react';
import { 
  X, 
  PackageCheck, 
  Search, 
  Truck, 
  ExternalLink, 
  RefreshCw, 
  FileText, 
  ShoppingBag, 
  ArrowRight,
  ShieldCheck,
  CreditCard
} from 'lucide-react';
import { Order } from '../types';

interface OrdersListModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  onTrackOrder: (order: Order) => void;
  onReorder: (order: Order) => void;
}

export const OrdersListModal: React.FC<OrdersListModalProps> = ({
  isOpen,
  onClose,
  orders,
  onTrackOrder,
  onReorder
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.items.some(item => item.product.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto border border-purple-100 shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-5 bg-purple-900 text-white flex items-center justify-between border-b border-purple-800">
          <div className="flex items-center gap-2.5">
            <PackageCheck className="w-6 h-6 text-purple-300" />
            <div>
              <h2 className="text-base sm:text-lg font-black leading-tight">My Order History ({orders.length})</h2>
              <p className="text-xs text-purple-300">Track shipments, download tax invoices & reorder favorite items</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-purple-200 hover:text-white rounded-xl hover:bg-purple-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          
          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Order ID, tracking number, or product name..."
              className="w-full bg-slate-50 border border-purple-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-3" />
          </div>

          {/* Orders List */}
          {filteredOrders.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-3">
              <ShoppingBag className="w-16 h-16 mx-auto stroke-1 text-purple-300" />
              <div className="text-base font-bold text-slate-700">No Orders Found</div>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                {searchQuery ? `No orders matched "${searchQuery}".` : 'You haven’t placed any orders yet.'}
              </p>
              <button
                onClick={onClose}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-md inline-block"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map(order => (
                <div
                  key={order.id}
                  className="bg-slate-50/80 rounded-2xl border border-purple-100 p-4 space-y-3 hover:border-purple-300 transition"
                >
                  {/* Top order summary */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-purple-100">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-slate-900 text-xs sm:text-sm">{order.id}</span>
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                          order.orderStatus === 'delivered'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-purple-100 text-purple-900'
                        }`}>
                          {order.orderStatus.replace(/_/g, ' ')}
                        </span>
                        <span className="text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-purple-100">
                          {order.paymentMethod}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">Placed on {order.date}</div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-black text-slate-900">
                        Total: ₹{order.totalAmount.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[10px] text-purple-700 font-mono font-bold">{order.trackingNumber}</div>
                    </div>
                  </div>

                  {/* Products list in order */}
                  <div className="space-y-2">
                    {order.items.map(item => (
                      <div key={item.product.id} className="flex items-center gap-3">
                        <img
                          src={item.product.image}
                          alt={item.product.title}
                          className="w-11 h-11 object-contain bg-white rounded-xl border border-purple-100 p-0.5 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-slate-900 truncate">{item.product.title}</h4>
                          <div className="text-[11px] text-purple-700 font-semibold">
                            Qty: {item.quantity} • {item.product.brand}
                          </div>
                        </div>
                        <div className="text-right text-xs font-black text-slate-900">
                          ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="pt-2 border-t border-purple-100 flex flex-wrap items-center justify-between gap-2">
                    <div className="text-[11px] text-slate-500 flex items-center gap-1 font-semibold">
                      <Truck className="w-3.5 h-3.5 text-purple-600" />
                      <span>Est. Delivery: {order.estimatedDelivery}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedInvoiceOrder(order)}
                        className="bg-white hover:bg-purple-50 text-purple-900 border border-purple-200 font-bold text-xs px-3 py-1.5 rounded-xl transition flex items-center gap-1"
                      >
                        <FileText className="w-3.5 h-3.5 text-purple-600" />
                        <span>Invoice</span>
                      </button>

                      <button
                        onClick={() => onReorder(order)}
                        className="bg-white hover:bg-purple-50 text-slate-700 border border-slate-200 font-bold text-xs px-3 py-1.5 rounded-xl transition flex items-center gap-1"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
                        <span>Reorder</span>
                      </button>

                      <button
                        onClick={() => onTrackOrder(order)}
                        className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl transition flex items-center gap-1 shadow-sm"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span>Track</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Invoice Modal Overlay */}
        {selectedInvoiceOrder && (
          <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 border border-purple-100 shadow-2xl relative text-left text-xs text-slate-800 animate-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-purple-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center font-black">
                    P
                  </div>
                  <div>
                    <div className="font-black text-sm text-slate-900">Purchase Retail Slip</div>
                    <div className="text-[10px] text-slate-500">Official Tax & Delivery Invoice</div>
                  </div>
                </div>
                <button onClick={() => setSelectedInvoiceOrder(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1 bg-slate-50 p-3 rounded-xl">
                <div className="flex justify-between font-bold">
                  <span>Invoice No:</span>
                  <span className="font-mono">{selectedInvoiceOrder.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Billed to:</span>
                  <span className="font-bold">{selectedInvoiceOrder.shippingAddress.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment Mode:</span>
                  <span className="font-bold text-purple-900">{selectedInvoiceOrder.paymentMethod}</span>
                </div>
              </div>

              <div className="space-y-1.5 py-1 max-h-36 overflow-y-auto">
                {selectedInvoiceOrder.items.map(i => (
                  <div key={i.product.id} className="flex justify-between text-slate-700">
                    <span className="truncate max-w-[220px]">{i.product.title} (x{i.quantity})</span>
                    <span className="font-bold">₹{(i.product.price * i.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-purple-100 space-y-1 text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₹{selectedInvoiceOrder.subtotal.toLocaleString('en-IN')}</span>
                </div>
                {selectedInvoiceOrder.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount:</span>
                    <span>-₹{selectedInvoiceOrder.discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charge:</span>
                  <span>{selectedInvoiceOrder.deliveryFee === 0 ? 'FREE' : `₹${selectedInvoiceOrder.deliveryFee}`}</span>
                </div>
                <div className="flex justify-between font-black text-sm text-slate-900 pt-1 border-t border-purple-100">
                  <span>Grand Total Paid:</span>
                  <span className="text-purple-950 font-black">₹{selectedInvoiceOrder.totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedInvoiceOrder(null)}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2.5 rounded-xl transition text-xs"
              >
                Close Receipt
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
