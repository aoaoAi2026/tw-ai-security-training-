'use client';

import { useUserStore } from '@/lib/store/userStore';
import { shopItems } from '@/data/shop';

export default function ShopPage() {
  const { profile, itemInventory, addItem, updateProfile } = useUserStore();

  const handleBuy = (itemId: string, price: number) => {
    if ((profile?.hacker_coins || 0) < price) return;
    updateProfile({
      hacker_coins: (profile?.hacker_coins || 0) - price
    });
    addItem(itemId, 1);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">道具商店</h1>

        {/* 金币 */}
        <div className="bg-card-bg border border-card-border rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">我的金币</h2>
              <p className="text-muted">完成任务和成就获得金币</p>
            </div>
            <div className="text-4xl font-bold text-yellow-400">
              🪙 {profile?.hacker_coins || 0}
            </div>
          </div>
        </div>

        {/* 道具列表 */}
        <div className="bg-card-bg border border-card-border rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-6">可用道具</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {shopItems.map(item => {
              const owned = itemInventory[item.id] || 0;
              const canBuy = (profile?.hacker_coins || 0) >= item.price;

              return (
                <div
                  key={item.id}
                  className="p-4 rounded-lg bg-background border border-card-border"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{item.name}</h3>
                    {owned > 0 && (
                      <span className="px-2 py-1 rounded bg-primary-blue/20 text-primary-blue text-xs">
                        ×{owned}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-muted mb-4">{item.description}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-yellow-400 font-semibold">
                      🪙 {item.price}
                    </span>
                    <button
                      onClick={() => handleBuy(item.id, item.price)}
                      disabled={!canBuy}
                      className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                        canBuy
                          ? 'bg-primary-blue hover:bg-primary-blue/80'
                          : 'bg-gray-600 opacity-50 cursor-not-allowed'
                      }`}
                    >
                      购买
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 我的道具 */}
        {Object.keys(itemInventory).length > 0 && (
          <div className="bg-card-bg border border-card-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-6">我的道具</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.entries(itemInventory).map(([itemId, count]) => {
                if (count <= 0) return null;
                const item = shopItems.find(i => i.id === itemId);
                if (!item) return null;

                return (
                  <div
                    key={itemId}
                    className="p-4 rounded-lg bg-background border border-card-border flex items-center gap-4"
                  >
                    <div className="text-2xl">🎁</div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted">{item.description}</p>
                    </div>
                    <div className="text-2xl font-bold text-primary-blue">
                      ×{count}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}