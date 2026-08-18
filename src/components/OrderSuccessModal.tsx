import React from 'react';
import { CheckCircle2, PackageCheck, Truck, MapPin, ArrowRight, ShieldCheck, ShoppingBag, CreditCard } from 'lucide-react';
import { Order } from '../types';

interface OrderSuccessModalProps {
  isOpen: boolean;
  order: Order | null;
  onClose: () => void;
  onTrackOrder: (order: Order) => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  isOpen,
  order,
  onClose,
  onTrackOrder
}) => {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-purple-100 shadow-2xl relative text-center space-y-5 animate-in zoom-in-95 duration-200">
        
        {/* Success Icon */}
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
        </div>

        <div>
          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
            Payment Confirmed • Order Placed
          </span>
          <h2 className="text-2xl font-black text-slate-900 mt-2">Thank You for Your Order!</h2>
          <p className="text-xs text-slate-500 mt-1">
            Your order has been placed successfully and is being prepped for dispatch.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-purple-50/70 rounded-2xl p-4 border border-purple-100 text-left space-y-2.5 text-xs">
          <div className="flex justify-between items-center pb-2 border-b border-purple-100">
            <span className="text-slate-500 font-semibold">Order ID:</span>
            <span className="font-black text-purple-900 bg-white px-2 py-0.5 rounded-md border border-purple-200">{order.id}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 font-semibold">Payment Method:</span>
            <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded-md border border-purple-100">
              {order.paymentMethod}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 font-semibold">Estimated Delivery:</span>
            <span className="font-bold text-slate-900 flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 text-purple-600" />
              <span>{order.estimatedDelivery}</span>
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 font-semibold">Shipping Address:</span>
            <span className="font-bold text-slate-900 truncate max-w-[220px]">
              {order.shippingAddress.locality}, {order.shippingAddress.city} - {order.shippingAddress.pincode}
            </span>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-purple-100 text-slate-900 font-black">
            <span>Total Paid:</span>
            <span className="text-sm text-purple-950 font-black">
              ₹{order.totalAmount.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-2">
          <button
            onClick={() => onTrackOrder(order)}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-black py-3.5 rounded-2xl shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2 transition text-xs sm:text-sm"
          >
            <PackageCheck className="w-4 h-4" />
            <span>Track Order Timeline</span>
          </button>

          <button
            onClick={onClose}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-2xl transition text-xs"
          >
            Continue Shopping
          </button>
        </div>

      </div>
    </div>
  );
};
