import React from 'react';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  Truck, 
  Package, 
  MapPin, 
  Navigation, 
  ShieldCheck, 
  Sparkles,
  RefreshCw,
  PhoneCall,
  UserCheck
} from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderTrackingModalProps {
  isOpen: boolean;
  order: Order | null;
  onClose: () => void;
  onAdvanceStatus?: (orderId: string) => void;
}

const STAGES: { key: OrderStatus; label: string; description: string }[] = [
  { key: 'placed', label: 'Order Placed', description: 'Order created in Purchase store' },
  { key: 'confirmed', label: 'Order Confirmed', description: 'Seller verified inventory & generated shipping manifest' },
  { key: 'processing', label: 'Processing & Packed', description: 'Item securely packed with tamper-evident seal' },
  { key: 'shipped', label: 'Shipped (In Transit)', description: 'Dispatched via Purchase Express Logistics' },
  { key: 'out_for_delivery', label: 'Out for Delivery', description: 'Assigned to courier partner in your locality' },
  { key: 'delivered', label: 'Delivered', description: 'Successfully handed over to recipient' }
];

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  order,
  onClose,
  onAdvanceStatus
}) => {
  if (!isOpen || !order) return null;

  const currentStageIndex = STAGES.findIndex(s => s.key === order.orderStatus);
  const activeIndex = currentStageIndex === -1 ? 0 : currentStageIndex;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto border border-purple-100 shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-5 bg-purple-900 text-white flex items-center justify-between border-b border-purple-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-purple-800 rounded-xl">
              <Navigation className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black leading-tight">Live Order Tracking</h2>
              <p className="text-[11px] text-purple-300 font-mono">Tracking No: {order.trackingNumber}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-purple-200 hover:text-white rounded-xl hover:bg-purple-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">

          {/* Delivery Status Summary Banner */}
          <div className="bg-gradient-to-r from-purple-50 via-indigo-50 to-purple-50 p-4 rounded-2xl border border-purple-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Estimated Delivery</div>
              <div className="text-sm font-black text-slate-900 flex items-center gap-1.5 mt-0.5">
                <Truck className="w-4 h-4 text-purple-600" />
                <span>{order.estimatedDelivery}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider ${
                order.orderStatus === 'delivered'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-purple-100 text-purple-900'
              }`}>
                {order.orderStatus.replace(/_/g, ' ')}
              </span>

              {onAdvanceStatus && order.orderStatus !== 'delivered' && (
                <button
                  onClick={() => onAdvanceStatus(order.id)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-[11px] px-3 py-1 rounded-xl transition flex items-center gap-1 shadow-xs"
                  title="Simulate advancing to next logistics milestone"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Simulate Next Stage</span>
                </button>
              )}
            </div>
          </div>

          {/* 6-Stage Tracking Timeline */}
          <div className="space-y-6 relative pl-6 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-purple-100">
            {STAGES.map((stage, idx) => {
              const isCompleted = idx <= activeIndex;
              const isCurrent = idx === activeIndex;

              return (
                <div key={stage.key} className="relative flex items-start gap-4">
                  {/* Step Dot */}
                  <div
                    className={`absolute -left-6 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition shadow-sm ${
                      isCompleted
                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" /> : idx + 1}
                  </div>

                  {/* Stage Text */}
                  <div className="flex-1 space-y-0.5">
                    <div className="flex items-center justify-between">
                      <h4 className={`text-xs font-black ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>
                        {stage.label}
                      </h4>
                      {isCurrent && (
                        <span className="text-[10px] bg-purple-600 text-white font-black px-2 py-0.2 rounded-md animate-pulse">
                          ACTIVE
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 leading-snug">{stage.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ordered Items Summary */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-purple-100 space-y-3">
            <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
              <Package className="w-4 h-4 text-purple-600" />
              <span>Products in this Delivery ({order.items.length})</span>
            </h4>

            <div className="space-y-2 max-h-40 overflow-y-auto">
              {order.items.map(item => (
                <div key={item.product.id} className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-purple-50 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img src={item.product.image} alt={item.product.title} className="w-9 h-9 object-contain rounded-lg p-0.5 border border-purple-50 shrink-0" />
                    <div className="truncate">
                      <div className="font-bold text-slate-900 truncate">{item.product.title}</div>
                      <div className="text-[10px] text-purple-700 font-semibold">Qty: {item.quantity} • {item.product.brand}</div>
                    </div>
                  </div>
                  <span className="text-xs font-black text-slate-900 shrink-0 pl-2">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Address & Driver Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-purple-50/50 rounded-2xl border border-purple-100 space-y-1">
              <div className="font-bold text-slate-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-purple-600" />
                <span>Delivery Address</span>
              </div>
              <div className="font-black text-slate-900">{order.shippingAddress.fullName}</div>
              <p className="text-slate-600 text-[11px] leading-tight">
                {order.shippingAddress.address}, {order.shippingAddress.city} - {order.shippingAddress.pincode}
              </p>
            </div>

            <div className="p-3 bg-purple-50/50 rounded-2xl border border-purple-100 space-y-1">
              <div className="font-bold text-slate-500 flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5 text-purple-600" />
                <span>Courier Executive</span>
              </div>
              <div className="font-black text-slate-900">Purchase Express Delivery Partner</div>
              <p className="text-slate-600 text-[11px] leading-tight">
                Contactless delivery enabled • Phone verification on delivery
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={onClose}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-2xl transition text-xs"
            >
              Close Tracking Window
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
