// src/components/Bookmark/index.tsx
import React from 'react';
import { Flex, Button, Card, Popover, Tabs, Tag, Empty } from 'antd';
import {
  StarOutlined,
  CloseOutlined,
  ArrowRightOutlined,
  StarFilled,
} from '@ant-design/icons';
import { DraggableTagGroup } from '@witok/components';
import { useBookmark } from '@/layout/hooks';
import './index.less';

const Bookmark: React.FC = () => {
  const {
    bookmarkList,
    bookmarkMenuConfig,
    open,
    setOpen,
    activeTabKey,
    setActiveTabKey,
    tagByTabKey,
    toggleBookmark,
    isBookmarked,
    removeFromBookmark,
    navigateToPage,
    convertToDraggableItems,
    handleBookmarkOrderChange,
  } = useBookmark();

  // 渲染收藏夹中的项目
  const renderBookmarkItems = () => {
    if (bookmarkList.length === 0) {
      return (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description='暂无收藏'
          style={{ padding: '20px 0' }}
        />
      );
    }

    return (
      <DraggableTagGroup
        items={convertToDraggableItems(bookmarkList)}
        onChange={handleBookmarkOrderChange}
        gap={8}
        wrap={true}
        renderTag={(item, index) => (
          <Tag
            key={item.id}
            className='bookmark-tag'
            closable
            onClose={() => removeFromBookmark(item.id as string)}
            onClick={() => navigateToPage(item.id as string)}
          >
            {item.text}
          </Tag>
        )}
      />
    );
  };

  // 渲染全部页面中的项目
  const renderChildrenByTabKey = (tabKey: string) => {
    const menuItems = tagByTabKey[tabKey] || [];

    return (
      <Flex wrap='wrap' gap={8} style={{ maxHeight: 200, overflowY: 'auto' }}>
        {menuItems.map(item => (
          <Tag
            key={item.key}
            className='bookmark-tag'
            onClick={() => navigateToPage(item.key)}
          >
            <Flex align='center' gap={4}>
              <span>{item.label}</span>
              {isBookmarked(item.key) ? (
                <StarFilled
                  onClick={e => {
                    e.stopPropagation();
                    toggleBookmark(item);
                  }}
                  style={{
                    color: '#FFD700',
                    filter: 'drop-shadow(0 0 2px rgba(255, 215, 0, 0.8))',
                    fontSize: 16,
                    cursor: 'pointer',
                  }}
                />
              ) : (
                <StarOutlined
                  onClick={e => {
                    e.stopPropagation();
                    toggleBookmark(item);
                  }}
                  style={{ fontSize: 16, cursor: 'pointer' }}
                />
              )}
            </Flex>
          </Tag>
        ))}
      </Flex>
    );
  };

  return (
    <Popover
      placement='right'
      content={
        <Flex gap={10}>
          <Card
            title={`我的收藏 (${bookmarkList.length})`}
            extra={
              <Button
                type='text'
                onClick={() => setOpen(true)}
                className='witok-primary-btn'
                icon={<ArrowRightOutlined />}
              />
            }
            style={{ width: 400 }}
          >
            {renderBookmarkItems()}
          </Card>
          {open && (
            <Card
              title='全部页面'
              extra={
                <Button
                  type='text'
                  onClick={() => setOpen(false)}
                  className='witok-close-btn'
                  icon={<CloseOutlined />}
                />
              }
              tabList={bookmarkMenuConfig}
              activeTabKey={activeTabKey}
              onTabChange={setActiveTabKey}
              className='custom-tab-card'
              style={{ width: 550 }}
            >
              {renderChildrenByTabKey(activeTabKey)}
            </Card>
          )}
        </Flex>
      }
      trigger='click'
    >
      <Button type='text' className='witok-upward-btn' icon={<StarOutlined />}>
        收藏夹
      </Button>
    </Popover>
  );
};

export default Bookmark;
