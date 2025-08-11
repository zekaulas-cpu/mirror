import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useSubscription } from '../hooks/useSubscription';
import { getProductByPriceId } from '../stripe-config';
import { signOut } from '../lib/supabase';
import { LogOut, Crown, Plus, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { isActive, subscription } = useSubscription();

  const currentProduct = subscription?.price_id ? getProductByPriceId(subscription.price_id) : null;

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Crown className="h-8 w-8 text-yellow-500 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                Welcome, {user?.email}
                {isActive && currentProduct && (
                  <div className="mt-1 text-xs text-green-600 font-medium">
                    Plano Ativo: {currentProduct.name}
                  </div>
                )}
              </div>
              <button
                onClick={handleSignOut}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {isActive ? (
            <div className="text-center py-16">
              <Crown className="mx-auto h-16 w-16 text-yellow-500 mb-6" />
              <h2 className="text-4xl font-bold text-gray-900 mb-4">🎉 Bem-vindo ao {currentProduct?.name || 'Mirror10'}!</h2>
              <p className="text-xl text-gray-600 mb-8">
                Sua assinatura está ativa. Aproveite todos os recursos premium disponíveis.
              </p>
              <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Recursos do {currentProduct?.name || 'Mirror10'}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Analytics em Tempo Real</h4>
                    <p className="text-gray-700 text-sm">Monitore suas métricas com atualizações instantâneas e dashboards interativos.</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Insights Detalhados</h4>
                    <p className="text-gray-700 text-sm">Análises profundas de performance com recomendações personalizadas.</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-violet-100 p-6 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Monitoramento 24/7</h4>
                    <p className="text-gray-700 text-sm">Vigilância contínua com alertas automáticos para eventos importantes.</p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-amber-100 p-6 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Suporte Especializado</h4>
                    <p className="text-gray-700 text-sm">Atendimento técnico dedicado com especialistas em Mirror10.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16">
              <Lock className="mx-auto h-16 w-16 text-gray-400 mb-6" />
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Assine o Mirror10 para acessar</h2>
              <p className="text-xl text-gray-600 mb-8">
                Desbloqueie analytics avançados e insights em tempo real com o Mirror10.
              </p>
              <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Recursos do Mirror10:</h3>
                <ul className="text-left space-y-3 mb-6">
                  <li className="flex items-center text-gray-700">
                    <Crown className="h-5 w-5 text-yellow-500 mr-3" />
                    Analytics em tempo real
                  </li>
                  <li className="flex items-center text-gray-700">
                    <Crown className="h-5 w-5 text-yellow-500 mr-3" />
                    Insights detalhados de performance
                  </li>
                  <li className="flex items-center text-gray-700">
                    <Crown className="h-5 w-5 text-yellow-500 mr-3" />
                    Monitoramento 24/7
                  </li>
                  <li className="flex items-center text-gray-700">
                    <Crown className="h-5 w-5 text-yellow-500 mr-3" />
                    Suporte técnico especializado
                  </li>
                </ul>
                <Link 
                  to="/subscribe"
                  className="w-full inline-flex justify-center items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  <Plus className="mr-2 h-5 w-5" />
                  Assinar Mirror10
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};