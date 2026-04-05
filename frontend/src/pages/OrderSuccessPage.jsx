import { Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, Mail } from 'lucide-react';

export default function OrderSuccessPage() {
  const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-12">
      <div className="max-w-lg mx-auto px-4 text-center">
        <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Thank you for your purchase. We've sent a confirmation email with your order details.
        </p>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Package className="w-5 h-5 text-primary-600" />
            <span className="text-sm text-gray-500 dark:text-gray-400">Order Number</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{orderNumber}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-8">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            What's Next?
          </h2>
          <div className="space-y-4 text-left">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4 text-primary-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Confirmation Email</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Check your inbox for order confirmation
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                <Package className="w-4 h-4 text-primary-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Order Processing</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Your order is being prepared for shipment
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/products" className="btn-primary inline-flex items-center justify-center gap-2">
            Continue Shopping
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link to="/" className="btn-outline inline-flex items-center justify-center gap-2">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
