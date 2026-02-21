import { Menu, Alert } from 'antd';
import { useEffect, useState } from 'react';
import { menuService } from '@services/menu.service';
import { useRouter } from 'next/router';
import { isMobile } from 'react-device-detect';
import * as Icons from '@ant-design/icons';

const getIcon = (iconName) => {
  if (!iconName) return null;

  const iconMap = {
    dashboard: 'DashboardOutlined',
    person: 'UserOutlined',
    settings: 'SettingOutlined',
    home: 'HomeOutlined',
    menu: 'MenuOutlined',
    folder: 'FolderOutlined',
    description: 'FileTextOutlined',
    assignment: 'FormOutlined',
    people: 'TeamOutlined',
    business: 'BankOutlined',
    list: 'UnorderedListOutlined',
    edit: 'EditOutlined',
    delete: 'DeleteOutlined',
    add: 'PlusOutlined',
    calendar: 'CalendarOutlined',
    field: 'FieldTimeOutlined',
  };

  const antIconName = iconMap[iconName.toLowerCase()] || 'FileOutlined';
  const IconComponent = Icons[antIconName];

  return IconComponent ? <IconComponent /> : null;
};

const upper = (text) => {
  return text ? text.toUpperCase() : text;
};

const hasChildren = (item) => {
  if (item?.dashboard) return false;
  const { children } = item;
  return children && Array.isArray(children) && children.length > 0;
};

const SectionTitle = ({ title, collapsed }) => {
  if (collapsed) {
    return (
      <div
        style={{
          padding: '16px 0',
          color: 'rgba(0, 0, 0, 0.45)',
          fontSize: 14,
          fontWeight: 700,
          textAlign: 'center',
          textTransform: 'uppercase',
          letterSpacing: 0,
        }}
      >
        {title?.charAt(0) || ''}
      </div>
    );
  }

  return (
    <div
      style={{
        padding: '16px 24px 8px',
        color: 'rgba(0, 0, 0, 0.45)',
        fontSize: 12,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
      }}
    >
      {title}
    </div>
  );
};

const buildMenuItems = (menuData, handleOpen, collapsed, router) => {
  return menuData.map((item) => {
    if (item.header) {
      return {
        type: 'group',
        key: `group-${item.id}`,
        label: <SectionTitle title={item.name} collapsed={collapsed} />,
        children: item.children
          ? buildMenuItems(item.children, handleOpen, collapsed, router)
          : [],
      };
    }

    if (hasChildren(item)) {
      return {
        key: item.id,
        label: upper(item.name),
        icon: getIcon(item.icon),
        children: item.children
          ? buildMenuItems(item.children, handleOpen, collapsed, router)
          : [],
      };
    }

    if (!item?.Page && !item?.dashboard) return null;

    const url = item.Page?.url;

    return {
      key: url,
      label: item.displayName || item.name,
      icon: getIcon(item.icon),
      onClick: async () => {
        if (url) {
          await router.push(url);
          if (isMobile && handleOpen) handleOpen();
        }
      },
    };
  }).filter(Boolean);
};

const SidebarList = ({ handleOpen, collapsed }) => {
  const [menus, setMenus] = useState([]);
  const [error, setError] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      try {
        const tree = await menuService.getTree();
        setMenus(tree);
      } catch (err) {
        setError(err.message);
      }
    };
    load();
  }, []);

  if (error) {
    return (
      <Alert
        message="Error al cargar los menús"
        description={error}
        type="error"
        showIcon
      />
    );
  }

  const menuItems = buildMenuItems(menus, handleOpen, collapsed, router);
  const selectedKey = router.asPath;
  const defaultOpenKeys = menus.map((item) => item.id?.toString());

  return (
    <Menu
      mode="inline"
      items={menuItems}
      selectedKeys={[selectedKey]}
      defaultOpenKeys={defaultOpenKeys}
      style={{
        borderRight: 0,
        height: '100%',
      }}
      theme="light"
    />
  );
};

export default SidebarList;
