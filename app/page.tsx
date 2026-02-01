export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 text-center">
          My Portfolio
        </h1>
        
        {/* 自己紹介セクション */}
        <section className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl text-black font-bold mb-4 flex items-center">
            <span className="bg-pink-500 w-2 h-6 mr-3 rounded-full"></span>
            1. 自己紹介
          </h2>
          <div className="space-y-2">
            <p className="text-lg font-medium text-gray-800">川村 朋世</p>
            <p className="text-gray-600">東京電機大学 工学部 情報通信工学科</p>
            <p className="text-gray-600">2007年2月20日生まれ</p>
          </div>
        </section>

        {/* スキルセクション */}
        <section className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl text-black font-bold mb-4 flex items-center">
            <span className="bg-blue-500 w-2 h-6 mr-3 rounded-full">
              </span>
            2. スキル
          </h2>
          <ul className="space-y-4">
            <li className="border-l-4 border-gray-200 pl-4">
              <span className="font-bold text-black text-sm block">C++</span>
              <p className="text-gray-600">大学の講義などで使用しています。</p>
            </li>
            <li className="border-l-4 border-gray-200 pl-4">
              <span className="font-bold text-gray-800 text-sm block">HTML / Next.js</span>
              <p className="text-gray-600">学習中です。Tailwind CSSでデザインしています。</p>
            </li>
          </ul>
        </section>

         <section className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl text-black font-bold mb-4 flex items-center">
            <span className="bg-green-400 w-2 h-6 mr-3 rounded-full">
             </span>
            3.作ったもの
          </h2>
          <ul className="space-y-4">
            <li className="border-l-4 border-gray-200 pl-4">
              <span className="font-bold text-black text-sm block">ホームページ</span>
              <p className="text-gray-600">HTMLの練習で作りました。</p>
              <p><a href="http://www.epoch-net.ne.jp/~odi/" target="_blank"
              className="text-blue-600 hover:text-blue-800 font-medium underline decoration-blue-200 underline-offset-4 transition-colors"
              >作成したホームページを見る</a></p>

            </li>
            <li className="border-l-4 border-gray-200 pl-4">
              <span className="font-bold text-black text-sm block">ゲーム</span>
              <p className="text-gray-600">サークルの企画にて作成。プランナーやりました。</p>
              <p><a href="https://unityroom.com/games/candymorecandy" target="_blank"
              className="text-blue-600 hover:text-blue-800 font-medium underline decoration-blue-200 underline-offset-4 transition-colors"
              >unityroomでゲームを遊ぶ</a></p>

            </li>
          </ul>
        </section>

         <section className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl text-black font-bold mb-4 flex items-center">
            <span className="bg-blue-500 w-2 h-6 mr-3 rounded-full">
              </span>
            4.Contact
          </h2>
          <ul className="space-y-4">
            <li className="border-l-4 border-gray-200 pl-4">
              <span className="font-bold text-black text-sm block">GitHub</span>
              <p><a href="https://github.com/tomoodi" target="_blank"
              className="text-blue-600 hover:text-blue-800 font-medium underline decoration-blue-200 underline-offset-4 transition-colors"
              >自分のURL</a></p>

            </li>
          </ul>
        </section>


        <p className="text-center text-gray-400 text-sm mt-12">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </main>
  );
}