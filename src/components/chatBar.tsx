import {Button} from 'antd';

const Sidebar = () => {
  // 模拟会话列表数据
  const conversations = [
    { id: 1, name: "会话助手1" },
    { id: 2, name: "会话助手2" },
    { id: 3, name: "会话助手3"}
  ];

  return (
    <div style={{
      width: '250px',
      borderRight: '1px solid #ddd',
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }}>
      {/* 侧边栏标题 */}
      <div style={{
        padding: '15px',
        borderBottom: '1px solid #ddd',
        fontSize: '18px',
        fontWeight: 'bold',
        backgroundColor: '#f5f5f5'
      }}>
        会话列表
      </div>

      {/* 会话列表 */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {conversations.map(conv => (
          <div
            key={conv.id}
            style={{
              padding: '15px',
              borderBottom: '1px solid #eee',
              cursor: 'pointer',
              backgroundColor: conv.id === 1 ? '#e3f2fd' : 'white'
            }}
          >
            <div style={{ fontWeight: '500', marginBottom: '5px' }}>{conv.name}</div>
            <div style={{ fontSize: '14px', color: '#666', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            </div>
          </div>
        ))}
      </div>

      {/* 新建会话按钮 */}
      <div style={{
        display: 'flex',
        justifyContent: 'center'
      }}>
        <Button type="primary">
          <span>+</span>
          <span>新建会话</span>
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
    