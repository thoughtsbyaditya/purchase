import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Truck, 
  ShieldCheck, 
  Check, 
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Zap,
  ShoppingBag,
  Plus,
  CreditCard,
  QrCode,
  Building2,
  Banknote,
  Clock,
  Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Address, CartItem, Order, User, PaymentMethod } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currentUser: User | null;
  onCompleteOrder: (order: Order) => void;
  onAddNewAddress?: (address: Address) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  currentUser,
  onCompleteOrder,
  onAddNewAddress
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Address selection
  const userAddresses = currentUser?.addresses && currentUser.addresses.length > 0
    ? currentUser.addresses
    : [
        {
          id: 'addr-default',
          fullName: currentUser ? currentUser.name : 'Piyush Yadav',
          mobile: '9876543210',
          pincode: '110001',
          locality: 'Connaught Place',
          address: 'Flat 402, Royal Purple Towers, Block B',
          city: 'New Delhi',
          state: 'Delhi',
          addressType: 'HOME' as const,
          isDefault: true
        }
      ];

  const [selectedAddressIndex, setSelectedAddressIndex] = useState<number>(0);
  const [showNewAddressForm, setShowNewAddressForm] = useState<boolean>(false);

  const [customAddress, setCustomAddress] = useState<Address>({
    fullName: currentUser ? currentUser.name : 'Piyush Yadav',
    mobile: '9876543210',
    pincode: '110001',
    locality: 'Connaught Place',
    address: 'Flat 402, Royal Purple Towers, Block B',
    city: 'New Delhi',
    state: 'Delhi',
    addressType: 'HOME'
  });

  const [deliverySpeed, setDeliverySpeed] = useState<'express' | 'standard'>('express');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('UPI');
  const [upiId, setUpiId] = useState('piyush@okaxis');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8821');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('•••');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [emiPlan, setEmiPlan] = useState<number>(6);

  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentActiveAddress = showNewAddressForm
    ? customAddress
    : userAddresses[selectedAddressIndex] || customAddress;

  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const mrpTotal = cartItems.reduce((acc, item) => acc + (item.product.originalPrice || item.product.price) * item.quantity, 0);
  const discountAmount = mrpTotal > subtotal ? mrpTotal - subtotal : 0;
  const deliveryFee = subtotal >= 499 || subtotal === 0 ? 0 : 40;
  const tax = Math.round(subtotal * 0.05); // 5% GST included
  const totalAmount = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    setIsProcessing(true);

    // Trigger celebratory confetti safely inside iframe
    try {
      if (typeof confetti === 'function') {
        confetti({
          particleCount: 150,
          spread: 90,
          origin: { y: 0.6 },
          disableForReducedMotion: true
        });
      }
    } catch {
      // Graceful fallback if window canvas is blocked in sandbox iframe
    }

    setTimeout(() => {
      const orderIdNumber = Math.floor(100000 + Math.random() * 900000);
      const trackingNumber = `TRK-PUR-${Math.floor(100000 + Math.random() * 900000)}`;

      const newOrder: Order = {
        id: `PUR-ORD-${orderIdNumber}`,
        userId: currentUser?.id,
        customerName: currentActiveAddress.fullName,
        customerEmail: currentUser?.email || 'customer@purchase.store',
        date: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        items: [...cartItems],
        subtotal,
        discountAmount,
        deliveryFee,
        tax,
        totalAmount,
        shippingAddress: { ...currentActiveAddress },
        paymentMethod: selectedPaymentMethod,
        paymentDetails: {
          upiId: selectedPaymentMethod === 'UPI' ? upiId : undefined,
          cardLast4: selectedPaymentMethod === 'CARD' ? '8821' : undefined,
          bankName: selectedPaymentMethod === 'NETBANKING' ? selectedBank : undefined,
          emiMonths: selectedPaymentMethod === 'EMI' ? emiPlan : undefined
        },
        orderStatus: 'placed',
        statusHistory: [
          {
            status: 'placed',
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
            note: 'Order placed successfully and payment verified.'
          }
        ],
        trackingNumber,
        estimatedDelivery: deliverySpeed === 'express' ? 'Tomorrow, 5:00 PM (24H Express)' : '2-3 Business Days'
      };

      if (showNewAddressForm && onAddNewAddress) {
        onAddNewAddress(customAddress);
      }

      setIsProcessing(false);
      onCompleteOrder(newOrder);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto border border-purple-100 shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-5 bg-purple-900 text-white flex items-center justify-between border-b border-purple-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-black tracking-tight">Secure Checkout</h2>
          </div>
          <button onClick={onClose} className="p-1 text-purple-200 hover:text-white rounded-lg transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-3 bg-purple-50/70 p-2 border-b border-purple-100 text-xs font-bold text-center">
          <button
            onClick={() => setStep(1)}
            className={`py-2 rounded-xl transition ${step === 1 ? 'bg-purple-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            1. Delivery Address
          </button>
          <button
            onClick={() => setStep(2)}
            className={`py-2 rounded-xl transition ${step === 2 ? 'bg-purple-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            2. Review Items
          </button>
          <button
            onClick={() => setStep(3)}
            className={`py-2 rounded-xl transition ${step === 3 ? 'bg-purple-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            3. Payment Method
          </button>
        </div>

        <div className="p-6 space-y-6">

          {/* STEP 1: Select / Add Delivery Address */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-purple-600" />
                  <span>Select Delivery Address</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShowNewAddressForm(!showNewAddressForm)}
                  className="text-xs font-bold text-purple-700 hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{showNewAddressForm ? 'Choose Saved Address' : 'Add New Address'}</span>
                </button>
              </div>

              {!showNewAddressForm ? (
                <div className="space-y-3">
                  {userAddresses.map((addr, idx) => (
                    <div
                      key={addr.id || idx}
                      onClick={() => setSelectedAddressIndex(idx)}
                      className={`p-4 rounded-2xl border-2 transition cursor-pointer flex items-start gap-3 ${
                        selectedAddressIndex === idx
                          ? 'border-purple-600 bg-purple-50/50 shadow-sm ring-2 ring-purple-100'
                          : 'border-slate-200 hover:border-purple-200 bg-white'
                      }`}
                    >
                      <div className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedAddressIndex === idx ? 'border-purple-600 bg-purple-600' : 'border-slate-300'}`}>
                        {selectedAddressIndex === idx && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                      <div className="flex-1 text-xs space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-black text-slate-900 text-sm">{addr.fullName}</span>
                          <span className="bg-purple-100 text-purple-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            {addr.addressType}
                          </span>
                        </div>
                        <p className="text-slate-600 leading-relaxed font-medium">
                          {addr.address}, {addr.locality}, {addr.city}, {addr.state} - <strong>{addr.pincode}</strong>
                        </p>
                        <p className="text-slate-500 font-semibold">Phone: +91 {addr.mobile}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* New Address Form */
                <div className="bg-purple-50/50 p-4 rounded-2xl border border-purple-200 space-y-3">
                  <h4 className="text-xs font-black text-purple-950">Add New Shipping Address</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={customAddress.fullName}
                        onChange={(e) => setCustomAddress({ ...customAddress, fullName: e.target.value })}
                        className="w-full bg-white border border-purple-200 rounded-xl p-2 font-bold text-slate-900 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Mobile Number</label>
                      <input
                        type="text"
                        value={customAddress.mobile}
                        onChange={(e) => setCustomAddress({ ...customAddress, mobile: e.target.value })}
                        className="w-full bg-white border border-purple-200 rounded-xl p-2 font-bold text-slate-900 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Pincode</label>
                      <input
                        type="text"
                        value={customAddress.pincode}
                        onChange={(e) => setCustomAddress({ ...customAddress, pincode: e.target.value })}
                        className="w-full bg-white border border-purple-200 rounded-xl p-2 font-bold text-slate-900 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Locality / Landmark</label>
                      <input
                        type="text"
                        value={customAddress.locality}
                        onChange={(e) => setCustomAddress({ ...customAddress, locality: e.target.value })}
                        className="w-full bg-white border border-purple-200 rounded-xl p-2 font-bold text-slate-900 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Flat, House no., Building, Apartment</label>
                      <input
                        type="text"
                        value={customAddress.address}
                        onChange={(e) => setCustomAddress({ ...customAddress, address: e.target.value })}
                        className="w-full bg-white border border-purple-200 rounded-xl p-2 font-bold text-slate-900 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">City</label>
                      <input
                        type="text"
                        value={customAddress.city}
                        onChange={(e) => setCustomAddress({ ...customAddress, city: e.target.value })}
                        className="w-full bg-white border border-purple-200 rounded-xl p-2 font-bold text-slate-900 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">State</label>
                      <input
                        type="text"
                        value={customAddress.state}
                        onChange={(e) => setCustomAddress({ ...customAddress, state: e.target.value })}
                        className="w-full bg-white border border-purple-200 rounded-xl p-2 font-bold text-slate-900 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full bg-purple-900 hover:bg-purple-950 text-white font-black py-3 rounded-2xl transition flex items-center justify-center gap-2 shadow-md"
              >
                <span>Proceed to Review Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* STEP 2: Review Products & Delivery Speed */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4 text-purple-600" />
                  <span>Order Items ({totalQuantity})</span>
                </h3>
                <span className="text-xs font-bold text-purple-700">Deliver to: {currentActiveAddress.pincode}</span>
              </div>

              {/* Items List */}
              <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-2xl border border-purple-100">
                    <img src={item.product.image} alt={item.product.title} className="w-12 h-12 object-contain bg-white rounded-lg p-1 shrink-0" />
                    <div className="flex-1 min-w-0 text-xs">
                      <div className="font-bold text-slate-900 truncate">{item.product.title}</div>
                      <div className="text-[11px] text-slate-500">Qty: {item.quantity} • {item.product.brand}</div>
                    </div>
                    <div className="text-xs font-black text-slate-900 text-right">
                      ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Speed Options */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-purple-600" />
                  <span>Select Delivery Speed</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    onClick={() => setDeliverySpeed('express')}
                    className={`p-3 rounded-2xl border-2 transition cursor-pointer flex items-center gap-3 ${
                      deliverySpeed === 'express'
                        ? 'border-purple-600 bg-purple-50/60 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-purple-200'
                    }`}
                  >
                    <Zap className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div className="text-xs">
                      <div className="font-black text-slate-900">24H Express Delivery</div>
                      <div className="text-[11px] text-emerald-700 font-semibold">Delivered Tomorrow • {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</div>
                    </div>
                  </div>

                  <div
                    onClick={() => setDeliverySpeed('standard')}
                    className={`p-3 rounded-2xl border-2 transition cursor-pointer flex items-center gap-3 ${
                      deliverySpeed === 'standard'
                        ? 'border-purple-600 bg-purple-50/60 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-purple-200'
                    }`}
                  >
                    <Truck className="w-5 h-5 text-purple-600 shrink-0" />
                    <div className="text-xs">
                      <div className="font-black text-slate-900">Standard Delivery</div>
                      <div className="text-[11px] text-slate-500 font-semibold">2-3 Business Days • FREE</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-3 rounded-2xl transition flex items-center gap-1 text-xs"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="flex-1 bg-purple-900 hover:bg-purple-950 text-white font-black py-3 rounded-2xl transition flex items-center justify-center gap-2 shadow-md text-xs"
                >
                  <span>Select Payment Method</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Payment Options & Instant Verification */}
          {step === 3 && (
            <div className="space-y-5">
              
              {/* Payment Methods */}
              <div className="space-y-3">
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-emerald-600" />
                  <span>Choose Payment Option</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {/* UPI */}
                  <div
                    onClick={() => setSelectedPaymentMethod('UPI')}
                    className={`p-3 rounded-2xl border-2 transition cursor-pointer flex items-center gap-3 ${
                      selectedPaymentMethod === 'UPI' ? 'border-purple-600 bg-purple-50/60 shadow-xs' : 'border-slate-200 bg-white hover:border-purple-200'
                    }`}
                  >
                    <QrCode className="w-5 h-5 text-purple-600 shrink-0" />
                    <div>
                      <div className="font-black text-slate-900">UPI / QR Code</div>
                      <div className="text-[10px] text-slate-500">Google Pay, PhonePe, Paytm</div>
                    </div>
                  </div>

                  {/* Cards */}
                  <div
                    onClick={() => setSelectedPaymentMethod('CARD')}
                    className={`p-3 rounded-2xl border-2 transition cursor-pointer flex items-center gap-3 ${
                      selectedPaymentMethod === 'CARD' ? 'border-purple-600 bg-purple-50/60 shadow-xs' : 'border-slate-200 bg-white hover:border-purple-200'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-indigo-600 shrink-0" />
                    <div>
                      <div className="font-black text-slate-900">Credit / Debit Card</div>
                      <div className="text-[10px] text-slate-500">Visa, Mastercard, RuPay</div>
                    </div>
                  </div>

                  {/* Net Banking */}
                  <div
                    onClick={() => setSelectedPaymentMethod('NETBANKING')}
                    className={`p-3 rounded-2xl border-2 transition cursor-pointer flex items-center gap-3 ${
                      selectedPaymentMethod === 'NETBANKING' ? 'border-purple-600 bg-purple-50/60 shadow-xs' : 'border-slate-200 bg-white hover:border-purple-200'
                    }`}
                  >
                    <Building2 className="w-5 h-5 text-cyan-600 shrink-0" />
                    <div>
                      <div className="font-black text-slate-900">Net Banking</div>
                      <div className="text-[10px] text-slate-500">All Major Indian Banks</div>
                    </div>
                  </div>

                  {/* Cash on Delivery */}
                  <div
                    onClick={() => setSelectedPaymentMethod('COD')}
                    className={`p-3 rounded-2xl border-2 transition cursor-pointer flex items-center gap-3 ${
                      selectedPaymentMethod === 'COD' ? 'border-purple-600 bg-purple-50/60 shadow-xs' : 'border-slate-200 bg-white hover:border-purple-200'
                    }`}
                  >
                    <Banknote className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-black text-slate-900">Cash on Delivery</div>
                      <div className="text-[10px] text-slate-500">Pay at your doorstep</div>
                    </div>
                  </div>
                </div>

                {/* Sub-inputs based on payment selection */}
                {selectedPaymentMethod === 'UPI' && (
                  <div className="bg-purple-50/60 p-3.5 rounded-2xl border border-purple-200 text-xs space-y-2">
                    <label className="font-bold text-slate-700">Enter UPI ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="e.g. yourname@okaxis"
                      className="w-full bg-white border border-purple-200 rounded-xl p-2 font-bold text-slate-900 focus:outline-none"
                    />
                    <p className="text-[10px] text-emerald-700 font-semibold">Simulated Instant Verification Enabled</p>
                  </div>
                )}

                {selectedPaymentMethod === 'CARD' && (
                  <div className="bg-purple-50/60 p-3.5 rounded-2xl border border-purple-200 text-xs space-y-2">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full bg-white border border-purple-200 rounded-xl p-2 font-mono font-bold text-slate-900 focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Valid Thru</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full bg-white border border-purple-200 rounded-xl p-2 font-mono font-bold text-slate-900 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">CVV</label>
                        <input
                          type="text"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full bg-white border border-purple-200 rounded-xl p-2 font-mono font-bold text-slate-900 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {selectedPaymentMethod === 'NETBANKING' && (
                  <div className="bg-purple-50/60 p-3.5 rounded-2xl border border-purple-200 text-xs space-y-2">
                    <label className="font-bold text-slate-700 block">Select Your Bank</label>
                    <select
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                      className="w-full bg-white border border-purple-200 rounded-xl p-2 font-bold text-slate-900 focus:outline-none"
                    >
                      <option value="HDFC Bank">HDFC Bank</option>
                      <option value="State Bank of India">State Bank of India (SBI)</option>
                      <option value="ICICI Bank">ICICI Bank</option>
                      <option value="Axis Bank">Axis Bank</option>
                      <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Price Calculation Summary */}
              <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-200 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600 font-medium">
                  <span>Subtotal ({totalQuantity} items):</span>
                  <span className="font-bold text-slate-900">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount on MRP:</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600 font-medium">
                  <span>Delivery Charges:</span>
                  {deliveryFee === 0 ? (
                    <span className="font-black text-emerald-700">FREE</span>
                  ) : (
                    <span className="font-bold text-slate-900">₹{deliveryFee}</span>
                  )}
                </div>
                <div className="flex justify-between text-slate-600 font-medium">
                  <span>GST / Taxes:</span>
                  <span className="font-bold text-slate-900">₹{tax.toLocaleString('en-IN')} (Included)</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-purple-200 font-black text-sm text-slate-900">
                  <span>Total Payable:</span>
                  <span className="text-base text-purple-950 font-black">
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-3.5 rounded-2xl transition flex items-center gap-1 text-xs"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handlePlaceOrder}
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black py-3.5 rounded-2xl transition shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                >
                  <Check className="w-5 h-5 stroke-[3]" />
                  <span>{isProcessing ? 'Verifying & Placing Order...' : `Pay ₹${totalAmount.toLocaleString('en-IN')} & Place Order`}</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
