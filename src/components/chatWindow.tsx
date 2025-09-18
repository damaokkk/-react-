import { Button } from 'antd';
const ChatArea = () => {
  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }}>
      {/* 聊天标题 */}
      <div style={{
        padding: '15px',
        borderBottom: '1px solid #ddd',
        backgroundColor: '#f5f5f5',
        fontSize: '18px',
        fontWeight: 'bold'
      }}>
        默认会话
      </div>

      {/* 消息展示区域 */}
      <div style={{
        flex: 1,
        padding: '15px',
        overflowY: 'auto',
        backgroundColor: '#fafafa'
      }}>

      </div>

      {/* 输入区域 */}
      <div style={{
        padding: '10px',
        borderTop: '1px solid #ddd',
        display: 'flex',
        gap: '10px',
        backgroundColor: 'white'
      }}>
        <input
          type="text"
          placeholder="输入消息..."
          style={{
            flex: 1,
            padding: '10px 15px',
            borderRadius: '20px',
            border: '1px solid #ddd',
            outline: 'none'
          }}
        />
        <Button type="primary">
          发送
        </Button>
      </div>
    </div>
  );
};

export default ChatArea;
