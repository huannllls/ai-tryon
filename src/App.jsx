import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  User,
  Loader2,
  MessageCircle,
  Shirt,
  Sliders,
  ShoppingCart,
  Tag,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  UserCircle,
  Camera,
  Upload,
  History,
  Star,
  Minus,
  Plus,
  Zap,
  TrendingUp,
  RefreshCw,
  ThumbsDown,
  AlertCircle,
  Wifi,
  WifiOff,
  HelpCircle,
  Gift,
  Radio,
  ZoomIn,
  RotateCcw,
  Heart,
  Share2,
  ChevronDown,
  Eye,
  Ruler,
  Info
} from 'lucide-react';

const skuList = [
  {
    id: 1,
    title: '亚麻修身连衣裙',
    price: 239,
    originalPrice: 299,
    tags: ['显瘦', 'AI 推荐'],
    same: '3.2 万人同款',
    colors: ['米白', '浅蓝', '藕粉'],
    sizes: ['S', 'M', 'L', 'XL'],
    material: '亚麻混纺',
    fit: '修身剪裁',
    coupon: 20,
    aiComment: '亚麻材质透气舒适，适合春夏穿着。藕粉色调显白提气色，搭配小白鞋完美适配画展场景，展现文艺气质。'
  },
  {
    id: 2,
    title: '文艺收腰长裙',
    price: 269,
    originalPrice: 339,
    tags: ['热卖', '直播同款'],
    same: '5.1 万人同款',
    colors: ['黑色', '墨绿', '酒红'],
    sizes: ['S', 'M', 'L'],
    material: '雪纺面料',
    fit: '收腰版型',
    coupon: 30,
    aiComment: '收腰设计打造完美身材曲线，墨绿色复古优雅。裙摆飘逸有垂坠感，非常适合看展拍照，轻松出片。'
  },
  {
    id: 3,
    title: '轻复古衬衫裙',
    price: 199,
    originalPrice: 249,
    tags: ['显瘦', '新品'],
    same: '1.8 万人同款',
    colors: ['奶白', '浅卡其'],
    sizes: ['M', 'L', 'XL'],
    material: '纯棉面料',
    fit: '宽松版型',
    coupon: 15,
    aiComment: '纯棉材质亲肤透气，宽松版型舒适不挑身材。简约复古风格，搭配帆布包和玛丽珍鞋，轻松打造文艺范儿。'
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <h1 className="text-sm font-semibold">
              AI 试衣助手 ·  AI 试衣导购
            </h1>
            <p className="text-xs text-slate-500">
              让试穿发生在犹豫之前
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span>转化率 +12%</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        <div className="flex justify-center">
          <PhoneDemo />
        </div>
      </main>
    </div>
  );
}

function PhoneDemo() {
  const [activeTab, setActiveTab] = useState(0);
  const [chatStep, setChatStep] = useState(0);
  const [tryOnItem, setTryOnItem] = useState(null);
  const [cartToast, setCartToast] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [adjustItem, setAdjustItem] = useState(null);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const [guideStep, setGuideStep] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackItem, setFeedbackItem] = useState(null);
  const [showDislikeModal, setShowDislikeModal] = useState(false);
  const [dislikeItem, setDislikeItem] = useState(null);
  const [compareMode, setCompareMode] = useState(false);
  const [compareItems, setCompareItems] = useState([]);
  const [userProfile, setUserProfile] = useState({
    height: 165,
    weight: 55,
    bodyType: '标准',
    style: '文艺',
    history: []
  });
  const [isOffline, setIsOffline] = useState(false);
  const [showDataPanel, setShowDataPanel] = useState(false);
  const [showDetailZoom, setShowDetailZoom] = useState(false);

  const tabs = [
    { id: 0, label: '对话', icon: MessageCircle },
    { id: 1, label: '试穿', icon: Shirt },
    { id: 2, label: '调整', icon: Sliders },
    { id: 3, label: '购物车', icon: ShoppingCart }
  ];

  const getRecommendedSize = (item) => {
    const { height, weight, bodyType } = userProfile;
    if (height <= 160 && weight <= 50) return 'S';
    if (height <= 165 && weight <= 55) return 'M';
    if (height <= 170 && weight <= 65) return 'L';
    return 'XL';
  };

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setTryOnItem(null);
    setAdjustItem(null);
    setCompareMode(false);
  };

  const handleTryOn = (item) => {
    setTryOnItem(item);
    setActiveTab(1);
    // 添加到历史记录
    if (!userProfile.history.find(h => h.id === item.id)) {
      setUserProfile(prev => ({
        ...prev,
        history: [...prev.history, { ...item, timestamp: Date.now() }].slice(-5)
      }));
    }
  };

  const handleAddToCart = (item) => {
    const existingItem = cartItems.find(i => i.id === item.id);
    if (existingItem) {
      setCartItems(cartItems.map(i => 
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1, selectedSize: getRecommendedSize(item), selectedColor: item.colors[0] }]);
    }
    setCartToast(true);
    setTimeout(() => setCartToast(false), 2000);
  };

  const handleAdjust = (item) => {
    setAdjustItem(item);
    setActiveTab(2);
  };

  const handleRemoveFromCart = (itemId) => {
    setCartItems(cartItems.filter(i => i.id !== itemId));
  };

  const handleQuantityChange = (itemId, delta) => {
    setCartItems(cartItems.map(i => {
      if (i.id === itemId) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const handleTryOnComplete = (item) => {
    setFeedbackItem(item);
    setShowFeedback(true);
  };

  const handleDislike = (item) => {
    setDislikeItem(item);
    setShowDislikeModal(true);
  };

  const handleCompare = (item) => {
    if (compareItems.find(i => i.id === item.id)) {
      setCompareItems(compareItems.filter(i => i.id !== item.id));
    } else if (compareItems.length < 2) {
      setCompareItems([...compareItems, item]);
    }
  };

  const dismissGuide = () => {
    if (guideStep < 2) {
      setGuideStep(guideStep + 1);
    } else {
      setShowGuide(false);
    }
  };

  return (
    <div className="relative">
      {/* 购物车提示 */}
      {cartToast && (
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-4 py-2 rounded-full text-xs flex items-center gap-2 shadow-lg z-50">
          <Check className="w-4 h-4" />
          已加入购物车
        </div>
      )}

      {/* 手机外框 */}
      <div className="w-72 h-[36rem] bg-black rounded-[2.8rem] p-2 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] flex-shrink-0">
        <div className="w-full h-full bg-slate-100 rounded-[2.2rem] overflow-hidden flex flex-col relative">

          {/* 离线提示 */}
          {isOffline && (
            <div className="absolute top-0 left-0 right-0 bg-amber-500 text-white text-[10px] py-1 px-3 flex items-center justify-center gap-1 z-50">
              <WifiOff className="w-3 h-3" />
              网络已断开，部分功能受限
            </div>
          )}

          {/* 新手引导 */}
          {showGuide && (
            <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl p-4 max-w-[90%]">
                {guideStep === 0 && (
                  <>
                    <div className="flex items-center gap-2 mb-3">
                      <UserCircle className="w-8 h-8 text-indigo-600" />
                      <div>
                        <h3 className="text-sm font-semibold">定制虚拟形象</h3>
                        <p className="text-[10px] text-slate-500">上传照片或设置身材参数</p>
                      </div>
                    </div>
                    <div className="h-1 bg-slate-100 rounded-full mb-3">
                      <div className="h-full w-1/3 bg-indigo-600 rounded-full" />
                    </div>
                  </>
                )}
                {guideStep === 1 && (
                  <>
                    <div className="flex items-center gap-2 mb-3">
                      <Shirt className="w-8 h-8 text-indigo-600" />
                      <div>
                        <h3 className="text-sm font-semibold">选择喜欢的款式</h3>
                        <p className="text-[10px] text-slate-500">AI 为你推荐适合的穿搭</p>
                      </div>
                    </div>
                    <div className="h-1 bg-slate-100 rounded-full mb-3">
                      <div className="h-full w-2/3 bg-indigo-600 rounded-full" />
                    </div>
                  </>
                )}
                {guideStep === 2 && (
                  <>
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-8 h-8 text-indigo-600" />
                      <div>
                        <h3 className="text-sm font-semibold">AI 智能试穿</h3>
                        <p className="text-[10px] text-slate-500">一键查看上身效果</p>
                      </div>
                    </div>
                    <div className="h-1 bg-slate-100 rounded-full mb-3">
                      <div className="h-full w-full bg-indigo-600 rounded-full" />
                    </div>
                  </>
                )}
                <button
                  onClick={dismissGuide}
                  className="w-full py-2 rounded-full text-xs bg-indigo-600 text-white"
                >
                  {guideStep < 2 ? '下一步' : '开始体验'}
                </button>
                <button
                  onClick={() => setShowGuide(false)}
                  className="w-full py-2 text-xs text-slate-400 mt-1"
                >
                  跳过引导
                </button>
              </div>
            </div>
          )}

          {/* 顶部导航 */}
          <div className="flex-shrink-0 bg-white border-b border-slate-200">
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">AI 试衣助手</div>
                  <div className="text-[10px] text-emerald-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    在线
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowDataPanel(true)}
                  className="text-slate-400 hover:text-indigo-600"
                >
                  <TrendingUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setShowAvatarModal(true)}
                  className="text-slate-400 hover:text-indigo-600"
                >
                  <UserCircle className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 流程导航 */}
            <div className="flex justify-around text-[10px] pb-2 px-1">
              {tabs.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabClick(tab.id)}
                    className={`flex flex-col items-center gap-1 px-2 py-1 rounded-lg transition-all relative flex-shrink-0 ${
                      isActive 
                        ? 'text-indigo-600 bg-indigo-50' 
                        : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="truncate">{tab.label}</span>
                    {tab.id === 3 && cartItems.length > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[8px] rounded-full flex items-center justify-center">
                        {cartItems.reduce((sum, i) => sum + i.quantity, 0)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 内容区 */}
          <div className="flex-1 min-h-0 overflow-hidden">
            {activeTab === 0 && (
              <ChatView 
                chatStep={chatStep} 
                setChatStep={setChatStep}
                onTryOn={handleTryOn}
                onAddToCart={handleAddToCart}
                onDislike={handleDislike}
                userProfile={userProfile}
                getRecommendedSize={getRecommendedSize}
                onCompare={handleCompare}
                compareItems={compareItems}
              />
            )}
            {activeTab === 1 && (
              <TryOnView 
                item={tryOnItem} 
                onAddToCart={handleAddToCart}
                onAdjust={handleAdjust}
                allItems={skuList}
                onShowAvatarModal={() => setShowAvatarModal(true)}
                userProfile={userProfile}
                getRecommendedSize={getRecommendedSize}
                onTryOnComplete={handleTryOnComplete}
                compareMode={compareMode}
                setCompareMode={setCompareMode}
                compareItems={compareItems}
                setCompareItems={setCompareItems}
                onCompare={handleCompare}
                showDetailZoom={showDetailZoom}
                setShowDetailZoom={setShowDetailZoom}
              />
            )}
            {activeTab === 2 && (
              <AdjustView 
                item={adjustItem}
                onAddToCart={handleAddToCart}
                allItems={skuList}
              />
            )}
            {activeTab === 3 && (
              <CartView 
                items={cartItems}
                onRemove={handleRemoveFromCart}
                onTryOn={handleTryOn}
                onQuantityChange={handleQuantityChange}
              />
            )}
          </div>

          {/* 虚拟形象定制弹窗 */}
          {showAvatarModal && (
            <AvatarModal 
              userProfile={userProfile}
              setUserProfile={setUserProfile}
              onClose={() => setShowAvatarModal(false)}
            />
          )}

          {/* 试穿反馈弹窗 */}
          {showFeedback && (
            <FeedbackModal 
              item={feedbackItem}
              onClose={() => setShowFeedback(false)}
            />
          )}

          {/* 不喜欢原因弹窗 */}
          {showDislikeModal && (
            <DislikeModal 
              item={dislikeItem}
              onClose={() => setShowDislikeModal(false)}
            />
          )}

          {/* 数据看板弹窗 */}
          {showDataPanel && (
            <DataPanelModal onClose={() => setShowDataPanel(false)} />
          )}

          {/* 面料细节放大弹窗 */}
          {showDetailZoom && (
            <DetailZoomModal onClose={() => setShowDetailZoom(false)} />
          )}
        </div>
      </div>
    </div>
  );
}

/* ===================== 对话视图 ===================== */

function ChatView({ chatStep, setChatStep, onTryOn, onAddToCart, onDislike, userProfile, getRecommendedSize, onCompare, compareItems }) {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 p-3 space-y-3 overflow-y-auto text-xs">
        {/* 历史记录提示 */}
        {userProfile.history.length > 0 && chatStep === 0 && (
          <div className="bg-indigo-50 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <History className="w-4 h-4 text-indigo-600" />
              <span className="text-indigo-600 font-medium">继续上次的试穿</span>
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {userProfile.history.slice(-3).map(item => (
                <button
                  key={item.id}
                  onClick={() => onTryOn(item)}
                  className="flex-shrink-0 w-12 h-14 bg-white rounded-lg flex items-center justify-center"
                >
                  <Shirt className="w-5 h-5 text-slate-300" />
                </button>
              ))}
            </div>
          </div>
        )}

        <Bubble ai text={`你好${userProfile.style ? `，${userProfile.style}风格爱好者` : ''}！我是 AI 试衣助手 👗 今天准备在什么场景穿？`} />

        {chatStep >= 1 && (
          <Bubble user text="周末去看画展，想显瘦一点。" />
        )}

        {/* 图片上传预览 */}
        {uploadedImage && (
          <div className="bg-white rounded-xl p-2 shadow max-w-[80%]">
            <div className="w-full h-24 bg-slate-100 rounded-lg flex items-center justify-center">
              <Camera className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-[10px] text-slate-500 mt-1 text-center">已上传参考图</p>
          </div>
        )}

        {chatStep === 2 && <Bubble ai loading />}

        {chatStep >= 3 && (
          <>
            <Bubble ai text="为你生成了多款可直接购买的试穿方案：" />

            {/* 直播同款入口 */}
            <button className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl p-3 flex items-center gap-2 shadow">
              <Radio className="w-5 h-5" />
              <div className="text-left">
                <div className="text-xs font-semibold">直播同款快速试穿</div>
                <div className="text-[10px] opacity-80">3 件热播商品等你试穿</div>
              </div>
              <ChevronRight className="w-4 h-4 ml-auto" />
            </button>

            <div className="space-y-2">
              {skuList.map(sku => {
                const recommendedSize = getRecommendedSize(sku);
                const isComparing = compareItems.find(i => i.id === sku.id);
                
                return (
                  <div
                    key={sku.id}
                    className="relative"
                    onMouseEnter={() => setHoveredCard(sku.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    {/* 商品卡片 */}
                    <div className={`bg-white rounded-xl p-3 shadow transition-all ${isComparing ? 'ring-2 ring-indigo-400' : ''}`}>
                      <div className="flex gap-3">
                        <div className="w-16 h-20 bg-gradient-to-br from-slate-200 to-slate-300 rounded-lg flex items-center justify-center flex-shrink-0 relative">
                          <User className="w-5 h-5 text-slate-400" />
                          {/* 对比选择 */}
                          <button
                            onClick={() => onCompare(sku)}
                            className={`absolute top-1 left-1 w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                              isComparing ? 'bg-indigo-600 border-indigo-600' : 'border-white bg-white/50'
                            }`}
                          >
                            {isComparing && <Check className="w-3 h-3 text-white" />}
                          </button>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-1">
                            <div className="text-xs font-semibold truncate">{sku.title}</div>
                            <button
                              onClick={() => onDislike(sku)}
                              className="text-slate-300 hover:text-slate-500 flex-shrink-0"
                            >
                              <ThumbsDown className="w-3 h-3" />
                            </button>
                          </div>
                          
                          {/* 价格和优惠 */}
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm font-bold text-indigo-600">¥{sku.price}</span>
                            <span className="text-[10px] text-slate-400 line-through">¥{sku.originalPrice}</span>
                            {sku.coupon && (
                              <span className="text-[10px] bg-rose-100 text-rose-600 px-1 rounded">
                                券¥{sku.coupon}
                              </span>
                            )}
                          </div>

                          {/* 材质和版型 */}
                          <div className="flex gap-1 mt-1 text-[10px] text-slate-500">
                            <span className="bg-slate-100 px-1.5 py-0.5 rounded">{sku.material}</span>
                            <span className="bg-slate-100 px-1.5 py-0.5 rounded">{sku.fit}</span>
                          </div>

                          {/* 标签 */}
                          <div className="flex gap-1 mt-1 flex-wrap">
                            {sku.tags.map(tag => (
                              <span
                                key={tag}
                                className={`text-[10px] px-1.5 py-0.5 rounded ${
                                  tag === '直播同款' 
                                    ? 'bg-rose-50 text-rose-600' 
                                    : 'bg-indigo-50 text-indigo-600'
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* 智能尺码推荐 */}
                          <div className="flex items-center gap-1 mt-1 text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full w-fit">
                            <Ruler className="w-3 h-3" />
                            <span>推荐 {recommendedSize} 码 ({userProfile.height}cm/{userProfile.weight}kg)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* 悬停按钮 */}
                    {hoveredCard === sku.id && (
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => onTryOn(sku)}
                          className="flex-1 py-2 rounded-full text-xs bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-1"
                        >
                          <Shirt className="w-3 h-3" />
                          试穿
                        </button>
                        <button
                          onClick={() => onAddToCart(sku)}
                          className="flex-1 py-2 rounded-full text-xs bg-indigo-600 text-white hover:bg-indigo-700 transition-colors flex items-center justify-center gap-1"
                        >
                          <ShoppingCart className="w-3 h-3" />
                          加购
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 对比提示 */}
            {compareItems.length > 0 && (
              <div className="bg-indigo-600 text-white rounded-xl p-3 flex items-center justify-between">
                <span className="text-xs">已选 {compareItems.length}/2 件对比</span>
                <button 
                  className="text-[10px] bg-white/20 px-2 py-1 rounded-full"
                  onClick={() => {/* 跳转对比 */}}
                >
                  查看对比
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* 底部输入区域 */}
      <div className="flex-shrink-0 p-3 bg-white border-t border-slate-200">
        {chatStep === 0 && (
          <div className="space-y-2">
            <button
              onClick={() => setChatStep(1)}
              className="w-full py-2 rounded-full text-xs bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              周末出行 / 看展
            </button>
            <button
              onClick={() => setShowUpload(true)}
              className="w-full py-2 rounded-full text-xs bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
            >
              <Upload className="w-3 h-3" />
              上传穿搭图片让 AI 分析
            </button>
          </div>
        )}

        {chatStep === 1 && (
          <button
            onClick={() => {
              setChatStep(2);
              setTimeout(() => setChatStep(3), 1000);
            }}
            className="w-full py-2 rounded-full text-xs bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            生成试穿效果
          </button>
        )}

        {chatStep >= 3 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowUpload(true)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 hover:bg-slate-200"
              >
                <Camera className="w-4 h-4 text-slate-500" />
              </button>
              <input
                type="text"
                placeholder="输入你的需求..."
                className="flex-1 min-w-0 px-3 py-2 rounded-full text-xs bg-slate-100 border-none outline-none focus:ring-2 focus:ring-indigo-200"
              />
              <button className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 hover:bg-indigo-700 transition-colors">
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 图片上传弹窗 */}
      {showUpload && (
        <div className="absolute inset-0 bg-black/50 flex items-end z-50">
          <div className="bg-white rounded-t-2xl p-4 w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold">上传图片</h3>
              <button onClick={() => setShowUpload(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => {
                  setUploadedImage(true);
                  setShowUpload(false);
                }}
                className="aspect-square bg-slate-100 rounded-xl flex flex-col items-center justify-center gap-2"
              >
                <Camera className="w-8 h-8 text-slate-400" />
                <span className="text-xs text-slate-500">拍照</span>
              </button>
              <button 
                onClick={() => {
                  setUploadedImage(true);
                  setShowUpload(false);
                }}
                className="aspect-square bg-slate-100 rounded-xl flex flex-col items-center justify-center gap-2"
              >
                <Upload className="w-8 h-8 text-slate-400" />
                <span className="text-xs text-slate-500">相册</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ===================== 试穿视图 ===================== */

function TryOnView({ item, onAddToCart, onAdjust, allItems, onShowAvatarModal, userProfile, getRecommendedSize, onTryOnComplete, compareMode, setCompareMode, compareItems, setCompareItems, onCompare, showDetailZoom, setShowDetailZoom }) {
  const [currentIndex, setCurrentIndex] = useState(item ? allItems.findIndex(i => i.id === item.id) : 0);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const currentItem = allItems[currentIndex >= 0 ? currentIndex : 0];
  const recommendedSize = getRecommendedSize(currentItem);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : allItems.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < allItems.length - 1 ? prev + 1 : 0));
  };

  const simulateLoad = () => {
    setIsLoading(true);
    setLoadError(false);
    setTimeout(() => {
      setIsLoading(false);
      onTryOnComplete(currentItem);
    }, 1500);
  };

  // 对比模式视图
  if (compareMode && compareItems.length === 2) {
    return (
      <div className="h-full flex flex-col">
        <div className="flex-1 p-3 overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold">对比试穿</h3>
            <button
              onClick={() => {
                setCompareMode(false);
                setCompareItems([]);
              }}
              className="text-xs text-indigo-600"
            >
              退出对比
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            {compareItems.map((compItem, idx) => (
              <div key={compItem.id} className="bg-white rounded-xl p-2 shadow">
                <div className="w-full h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center relative">
                  <User className="w-12 h-12 text-slate-300" />
                  <Shirt className="w-8 h-8 text-indigo-400 absolute" />
                </div>
                <div className="mt-2">
                  <div className="text-[10px] font-semibold truncate">{compItem.title}</div>
                  <div className="text-xs font-bold text-indigo-600">¥{compItem.price}</div>
                  <div className="text-[10px] text-slate-500 mt-1">{compItem.material}</div>
                </div>
                <button
                  onClick={() => onAddToCart(compItem)}
                  className="w-full mt-2 py-1.5 rounded-full text-[10px] bg-indigo-600 text-white"
                >
                  加购
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 p-3 overflow-y-auto">
        {/* 顶部按钮 */}
        <div className="flex gap-2 mb-3">
          <button
            onClick={onShowAvatarModal}
            className="flex-1 py-2 rounded-xl text-[10px] bg-gradient-to-r from-indigo-500 to-purple-500 text-white flex items-center justify-center gap-1 shadow"
          >
            <UserCircle className="w-3 h-3" />
            定制虚拟形象
          </button>
          <button
            onClick={() => setCompareMode(true)}
            className="px-3 py-2 rounded-xl text-[10px] bg-slate-100 flex items-center justify-center gap-1"
          >
            <Eye className="w-3 h-3" />
            对比
          </button>
        </div>

        {/* 试穿效果展示 */}
        <div className="bg-white rounded-2xl p-3 shadow">
          <div className="relative">
            <div className="w-full h-44 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 rounded-xl flex items-center justify-center relative overflow-hidden">
              {isLoading ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
                  <span className="text-xs text-slate-500">AI 生成中...</span>
                </div>
              ) : loadError ? (
                <div className="flex flex-col items-center gap-2">
                  <AlertCircle className="w-8 h-8 text-red-400" />
                  <span className="text-xs text-slate-500">加载失败</span>
                  <div className="flex gap-2">
                    <button
                      onClick={simulateLoad}
                      className="text-[10px] bg-indigo-100 text-indigo-600 px-2 py-1 rounded"
                    >
                      重试
                    </button>
                    <button className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded">
                      2D 试穿
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="relative">
                    <User className="w-20 h-20 text-slate-300" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Shirt className="w-14 h-14 text-indigo-400 opacity-80" />
                    </div>
                  </div>
                  
                  {/* 点击放大细节 */}
                  <button
                    onClick={() => setShowDetailZoom(true)}
                    className="absolute bottom-2 right-2 bg-white/80 backdrop-blur px-2 py-1 rounded-full text-[10px] flex items-center gap-1"
                  >
                    <ZoomIn className="w-3 h-3" />
                    查看细节
                  </button>
                </>
              )}
              
              <div className="absolute top-2 left-2 bg-white/80 backdrop-blur px-2 py-1 rounded-full text-[10px] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-500" />
                AI 生成
              </div>
            </div>

            {/* 左右切换 */}
            <button
              onClick={handlePrev}
              className="absolute left-1 top-1/2 -translate-y-1/2 w-6 h-6 bg-white/80 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-1 top-1/2 -translate-y-1/2 w-6 h-6 bg-white/80 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* AI 搭配解读 */}
          <div className="mt-3 bg-indigo-50 rounded-xl p-2">
            <div className="flex items-center gap-1 mb-1">
              <Sparkles className="w-3 h-3 text-indigo-600" />
              <span className="text-[10px] font-semibold text-indigo-600">AI 搭配解读</span>
            </div>
            <p className="text-[10px] text-slate-600 leading-relaxed">
              {currentItem.aiComment}
            </p>
          </div>

          {/* 商品信息 */}
          <div className="mt-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-xs font-semibold truncate">{currentItem.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-bold text-indigo-600">¥{currentItem.price}</span>
                  <span className="text-[10px] text-slate-400 line-through">¥{currentItem.originalPrice}</span>
                  {currentItem.coupon && (
                    <span className="text-[10px] bg-rose-100 text-rose-600 px-1 rounded flex items-center gap-0.5">
                      <Gift className="w-2 h-2" />
                      券¥{currentItem.coupon}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex gap-1">
                <button className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center">
                  <Heart className="w-3 h-3 text-slate-400" />
                </button>
                <button className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center">
                  <Share2 className="w-3 h-3 text-slate-400" />
                </button>
              </div>
            </div>

            {/* 材质和版型 */}
            <div className="flex gap-1 mt-2 text-[10px] text-slate-500">
              <span className="bg-slate-100 px-1.5 py-0.5 rounded">{currentItem.material}</span>
              <span className="bg-slate-100 px-1.5 py-0.5 rounded">{currentItem.fit}</span>
            </div>

            {/* 颜色选择 */}
            <div className="mt-2">
              <p className="text-[10px] text-slate-500 mb-1">颜色</p>
              <div className="flex gap-1 flex-wrap">
                {currentItem.colors.map((color, idx) => (
                  <button
                    key={color}
                    className={`px-2 py-1 text-[10px] rounded-full border transition-colors ${
                      idx === 0 ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-200'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* 尺码选择 - 带智能推荐 */}
            <div className="mt-2">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-[10px] text-slate-500">尺码</p>
                <span className="text-[10px] text-emerald-600 flex items-center gap-0.5">
                  <Info className="w-3 h-3" />
                  根据您的身材推荐 {recommendedSize} 码
                </span>
              </div>
              <div className="flex gap-1 flex-wrap">
                {currentItem.sizes.map((size) => (
                  <button
                    key={size}
                    className={`w-8 h-8 text-[10px] rounded-lg border transition-colors relative ${
                      size === recommendedSize 
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-600' 
                        : 'border-slate-200'
                    }`}
                  >
                    {size}
                    {size === recommendedSize && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full flex items-center justify-center">
                        <Check className="w-2 h-2 text-white" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 指示点 */}
        <div className="flex justify-center gap-1 mt-2">
          {allItems.map((_, idx) => (
            <div
              key={idx}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                idx === currentIndex ? 'bg-indigo-600' : 'bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 底部操作 */}
      <div className="flex-shrink-0 p-3 bg-white border-t border-slate-200">
        <div className="flex gap-2">
          <button
            onClick={() => onAdjust(currentItem)}
            className="flex-1 py-2 rounded-full text-xs bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-1"
          >
            <Sliders className="w-3 h-3" />
            微调
          </button>
          <button
            onClick={() => onAddToCart(currentItem)}
            className="flex-1 py-2 rounded-full text-xs bg-indigo-600 text-white hover:bg-indigo-700 transition-colors flex items-center justify-center gap-1"
          >
            <ShoppingCart className="w-3 h-3" />
            加购
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===================== 调整视图 ===================== */

function AdjustView({ item, onAddToCart, allItems }) {
  const currentItem = item || allItems[0];
  const [brightness, setBrightness] = useState(50);
  const [contrast, setContrast] = useState(50);
  const [saturation, setSaturation] = useState(50);

  const resetParams = () => {
    setBrightness(50);
    setContrast(50);
    setSaturation(50);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 p-3 overflow-y-auto">
        <div className="bg-white rounded-2xl p-3 shadow">
          {/* 预览区 */}
          <div className="w-full h-36 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 rounded-xl flex items-center justify-center relative">
            <div className="relative">
              <User className="w-16 h-16 text-slate-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Shirt className="w-12 h-12 text-indigo-400 opacity-80" />
              </div>
            </div>
            <div className="absolute top-2 right-2 bg-white/80 backdrop-blur px-2 py-1 rounded-full text-[10px] flex items-center gap-1">
              <Maximize2 className="w-3 h-3" />
              全屏
            </div>
          </div>

          <div className="flex items-center justify-between mt-3">
            <h3 className="text-xs font-semibold truncate">{currentItem.title}</h3>
            <button
              onClick={resetParams}
              className="text-[10px] text-indigo-600 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              一键还原
            </button>
          </div>

          {/* 调整选项 */}
          <div className="mt-3 space-y-3">
            <div>
              <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                <span>亮度</span>
                <span>{brightness}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={brightness}
                onChange={(e) => setBrightness(e.target.value)}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                <span>对比度</span>
                <span>{contrast}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={contrast}
                onChange={(e) => setContrast(e.target.value)}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                <span>饱和度</span>
                <span>{saturation}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={saturation}
                onChange={(e) => setSaturation(e.target.value)}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <div>
              <p className="text-[10px] text-slate-500 mb-1">快速调整</p>
              <div className="flex gap-1 flex-wrap">
                {['自然光', '暖色调', '冷色调', '复古'].map((preset) => (
                  <button
                    key={preset}
                    className="px-2 py-1 text-[10px] rounded-full border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] text-slate-500 mb-1">背景场景</p>
              <div className="flex gap-1 flex-wrap">
                {['画廊', '咖啡馆', '户外', '室内'].map((scene, idx) => (
                  <button
                    key={scene}
                    className={`px-2 py-1 text-[10px] rounded-full border transition-colors ${
                      idx === 0 ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    {scene}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 底部操作 */}
      <div className="flex-shrink-0 p-3 bg-white border-t border-slate-200">
        <div className="flex gap-2">
          <button className="flex-1 py-2 rounded-full text-xs bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-1">
            <RefreshCw className="w-3 h-3" />
            重新生成
          </button>
          <button
            onClick={() => onAddToCart(currentItem)}
            className="flex-1 py-2 rounded-full text-xs bg-indigo-600 text-white hover:bg-indigo-700 transition-colors flex items-center justify-center gap-1"
          >
            <ShoppingCart className="w-3 h-3" />
            加购
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===================== 购物车视图 ===================== */

function CartView({ items, onRemove, onTryOn, onQuantityChange }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCoupon = items.reduce((sum, item) => sum + (item.coupon || 0), 0);
  const total = subtotal - totalCoupon;
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  
  // 满减提示
  const nextThreshold = 500;
  const amountToNext = Math.max(0, nextThreshold - subtotal);

  return (
    <div className="h-full flex flex-col">
      {/* 满减提示 */}
      {items.length > 0 && amountToNext > 0 && (
        <div className="flex-shrink-0 bg-rose-50 px-3 py-2 text-[10px] text-rose-600 flex items-center gap-1">
          <Gift className="w-3 h-3" />
          再买 ¥{amountToNext.toFixed(0)} 可享满 ¥500 减 ¥50
        </div>
      )}

      {/* 内容区域 */}
      <div className="flex-1 p-3 overflow-y-auto">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400">
            <ShoppingCart className="w-12 h-12 mb-2" />
            <p className="text-xs">购物车是空的</p>
            <p className="text-[10px] mt-1">去试穿喜欢的衣服吧</p>
          </div>
        ) : (
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-xl p-3 shadow">
                <div className="flex gap-2">
                  <div className="w-14 h-16 bg-gradient-to-br from-slate-200 to-slate-300 rounded-lg flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-slate-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-1">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">{item.title}</div>
                        <div className="flex items-center gap-1 mt-0.5">
                          <span className="text-sm font-bold text-indigo-600">¥{item.price}</span>
                          {item.coupon && (
                            <span className="text-[10px] text-rose-500">-¥{item.coupon}</span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => onRemove(item.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors flex-shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="flex gap-2 mt-1 text-[10px] text-slate-500">
                      <span>{item.selectedColor}</span>
                      <span>{item.selectedSize} 码</span>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <button
                        onClick={() => onTryOn(item)}
                        className="text-[10px] text-indigo-600 flex items-center gap-1"
                      >
                        <Shirt className="w-3 h-3" />
                        再次试穿
                      </button>
                      
                      {/* 数量调整 */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onQuantityChange(item.id, -1)}
                          className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3 text-slate-500" />
                        </button>
                        <span className="text-xs w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onQuantityChange(item.id, 1)}
                          className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center"
                        >
                          <Plus className="w-3 h-3 text-slate-500" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 底部结算 */}
      <div className="flex-shrink-0 p-3 bg-white border-t border-slate-200">
        {items.length > 0 ? (
          <>
            <div className="space-y-1 mb-2 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>商品金额 ({totalCount} 件)</span>
                <span>¥{subtotal}</span>
              </div>
              {totalCoupon > 0 && (
                <div className="flex justify-between text-rose-500">
                  <span>优惠券</span>
                  <span>-¥{totalCoupon}</span>
                </div>
              )}
              <div className="flex justify-between font-bold pt-1 border-t border-slate-100">
                <span>合计</span>
                <span className="text-indigo-600">¥{total}</span>
              </div>
            </div>
            <button className="w-full py-2 rounded-full text-xs bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">
              立即结算
            </button>
          </>
        ) : (
          <button className="w-full py-2 rounded-full text-xs bg-slate-100 text-slate-400">
            购物车为空
          </button>
        )}
      </div>
    </div>
  );
}

/* ===================== 虚拟形象定制弹窗 ===================== */

function AvatarModal({ userProfile, setUserProfile, onClose }) {
  const [height, setHeight] = useState(userProfile.height);
  const [weight, setWeight] = useState(userProfile.weight);
  const [bodyType, setBodyType] = useState(userProfile.bodyType);
  const [style, setStyle] = useState(userProfile.style);

  const handleSave = () => {
    setUserProfile({ ...userProfile, height, weight, bodyType, style });
    onClose();
  };

  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-4 w-full max-w-[90%] max-h-[85%] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold">定制你的虚拟形象</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 头像上传区 */}
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center border-2 border-dashed border-slate-300 relative">
            <UserCircle className="w-10 h-10 text-slate-300" />
            <div className="absolute bottom-0 right-0 w-7 h-7 bg-indigo-600 rounded-full flex items-center justify-center">
              <Camera className="w-3 h-3 text-white" />
            </div>
          </div>
        </div>

        {/* 身材参数 */}
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-[10px] text-slate-500 mb-1">
              <span>身高</span>
              <span>{height} cm</span>
            </div>
            <input
              type="range"
              min="150"
              max="190"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-[10px] text-slate-500 mb-1">
              <span>体重</span>
              <span>{weight} kg</span>
            </div>
            <input
              type="range"
              min="40"
              max="100"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          <div>
            <p className="text-[10px] text-slate-500 mb-1">体型</p>
            <div className="flex gap-2">
              {['纤细', '标准', '丰满'].map((type) => (
                <button
                  key={type}
                  onClick={() => setBodyType(type)}
                  className={`flex-1 py-2 text-[10px] rounded-lg border transition-colors ${
                    bodyType === type ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] text-slate-500 mb-1">风格偏好</p>
            <div className="flex gap-2 flex-wrap">
              {['文艺', '甜美', '简约', '复古', '运动'].map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={`px-3 py-1.5 text-[10px] rounded-full border transition-colors ${
                    style === s ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full mt-4 py-2 rounded-full text-xs bg-indigo-600 text-white"
        >
          保存形象
        </button>
      </div>
    </div>
  );
}

/* ===================== 试穿反馈弹窗 ===================== */

function FeedbackModal({ item, onClose }) {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  return (
    <div className="absolute inset-0 bg-black/50 flex items-end z-50">
      <div className="bg-white rounded-t-2xl p-4 w-full">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-semibold">试穿效果如何？</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mb-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className="p-1"
            >
              <Star
                className={`w-6 h-6 ${
                  star <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'
                }`}
              />
            </button>
          ))}
        </div>

        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="有什么建议？（如：面料显示不真实）"
          className="w-full h-16 p-2 text-xs bg-slate-100 rounded-lg resize-none outline-none focus:ring-2 focus:ring-indigo-200"
        />

        <button
          onClick={onClose}
          className="w-full mt-3 py-2 rounded-full text-xs bg-indigo-600 text-white"
        >
          提交反馈
        </button>
      </div>
    </div>
  );
}

/* ===================== 不喜欢原因弹窗 ===================== */

function DislikeModal({ item, onClose }) {
  const reasons = ['风格不符', '价格过高', '颜色不喜欢', '版型不适合', '其他'];

  return (
    <div className="absolute inset-0 bg-black/50 flex items-end z-50">
      <div className="bg-white rounded-t-2xl p-4 w-full">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-semibold">不喜欢的原因</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="space-y-2">
          {reasons.map((reason) => (
            <button
              key={reason}
              onClick={onClose}
              className="w-full py-2 text-xs text-left px-3 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
            >
              {reason}
            </button>
          ))}
        </div>

        <p className="text-[10px] text-slate-400 mt-3 text-center">
          您的反馈将帮助我们优化推荐
        </p>
      </div>
    </div>
  );
}

/* ===================== 数据看板弹窗 ===================== */

function DataPanelModal({ onClose }) {
  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-4 w-full max-w-[90%]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold">产品数据预览</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-indigo-50 rounded-xl p-3 text-center">
            <div className="text-lg font-bold text-indigo-600">12%</div>
            <div className="text-[10px] text-slate-500">转化率提升</div>
          </div>
          <div className="bg-emerald-50 rounded-xl p-3 text-center">
            <div className="text-lg font-bold text-emerald-600">35%</div>
            <div className="text-[10px] text-slate-500">退货率降低</div>
          </div>
          <div className="bg-amber-50 rounded-xl p-3 text-center">
            <div className="text-lg font-bold text-amber-600">1000+</div>
            <div className="text-[10px] text-slate-500">用户试穿</div>
          </div>
          <div className="bg-rose-50 rounded-xl p-3 text-center">
            <div className="text-lg font-bold text-rose-600">4.8</div>
            <div className="text-[10px] text-slate-500">平均评分</div>
          </div>
        </div>

        <div className="mt-3 bg-slate-50 rounded-xl p-3">
          <div className="text-[10px] text-slate-500 mb-2">热门试穿品类</div>
          <div className="flex gap-1">
            {['连衣裙', 'T恤', '半身裙'].map((cat, idx) => (
              <div key={cat} className="flex-1">
                <div className="h-12 bg-indigo-200 rounded-lg relative overflow-hidden">
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-indigo-500"
                    style={{ height: `${80 - idx * 20}%` }}
                  />
                </div>
                <div className="text-[10px] text-center mt-1">{cat}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== 面料细节放大弹窗 ===================== */

function DetailZoomModal({ onClose }) {
  return (
    <div className="absolute inset-0 bg-black/90 flex items-center justify-center z-50">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white"
      >
        <X className="w-6 h-6" />
      </button>
      
      <div className="p-4 w-full">
        <div className="w-full h-64 bg-gradient-to-br from-slate-300 to-slate-400 rounded-xl flex items-center justify-center">
          <div className="text-center text-white">
            <ZoomIn className="w-8 h-8 mx-auto mb-2" />
            <p className="text-xs">面料细节放大</p>
            <p className="text-[10px] mt-1 opacity-70">亚麻混纺 · 透气舒适</p>
          </div>
        </div>
        
        <div className="mt-4 flex justify-center gap-2">
          {['面料', '纹理', '做工'].map((detail, idx) => (
            <button
              key={detail}
              className={`px-3 py-1.5 rounded-full text-xs ${
                idx === 0 ? 'bg-white text-slate-900' : 'bg-white/20 text-white'
              }`}
            >
              {detail}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===================== 气泡组件 ===================== */

function Bubble({ ai, user, text, loading }) {
  return (
    <div className={`flex ${user ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] p-3 rounded-2xl text-xs ${
          user
            ? 'bg-slate-900 text-white'
            : 'bg-indigo-50 text-slate-800'
        }`}
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
        ) : (
          text
        )}
      </div>
    </div>
  );
}