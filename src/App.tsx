// App.jsx
import Sidebar from './components/chatBar.tsx';
import ChatArea from './components/chatWindow.tsx';

function App() {
  return (
    <div style={{
      display: 'flex',
      height: '100vh', // 让整个聊天界面占满浏览器视口高度
      overflow: 'hidden', // 防止内容溢出时出现滚动条（可根据需要调整）
    }}>
      <Sidebar />
      <ChatArea />
    </div>
  );
}

export default App;