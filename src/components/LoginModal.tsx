
import { useState } from "react";
import { X } from "lucide-react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

const LoginModal = ({ isOpen, onClose, onLogin }: LoginModalProps) => {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  const handleSocialLogin = (provider: string) => {
    console.log(`Logging in with ${provider}`);
    onLogin();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-serif text-rose-900">
              {isLogin ? "Welcome Back" : "Join Us"}
            </h2>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <p className="text-gray-600 mb-6 text-center">
            {isLogin ? "Sign in to access our full wedding gallery" : "Create an account to view exclusive content"}
          </p>

          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <button 
              onClick={() => handleSocialLogin("Google")}
              className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 rounded-lg py-3 px-4 hover:border-rose-300 hover:bg-rose-50 transition-all"
            >
              <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">G</div>
              Continue with Google
            </button>
            
            <button 
              onClick={() => handleSocialLogin("Facebook")}
              className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white rounded-lg py-3 px-4 hover:bg-blue-700 transition-all"
            >
              <div className="w-5 h-5 bg-blue-800 rounded-full flex items-center justify-center text-white text-xs font-bold">f</div>
              Continue with Facebook
            </button>
            
            <button 
              onClick={() => handleSocialLogin("Instagram")}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg py-3 px-4 hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              <div className="w-5 h-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-xs font-bold">📷</div>
              Continue with Instagram
            </button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>

          {/* Email Form */}
          <form className="space-y-4">
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
            />
            
            <button
              type="submit"
              onClick={(e) => {
                e.preventDefault();
                onLogin();
              }}
              className="w-full bg-rose-600 text-white py-3 rounded-lg hover:bg-rose-700 transition-colors font-medium"
            >
              {isLogin ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-rose-600 hover:text-rose-700 text-sm"
            >
              {isLogin ? "Need an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
