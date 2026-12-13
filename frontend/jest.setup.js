jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  const inset = { top: 0, right: 0, bottom: 0, left: 0 };
  const frame = { x: 0, y: 0, width: 390, height: 844 };
  return {
    SafeAreaProvider: ({ children }) => children,
    SafeAreaView: ({ children }) => children,
    SafeAreaInsetsContext: React.createContext(inset),
    SafeAreaFrameContext: React.createContext(frame),
    useSafeAreaInsets: () => inset,
    useSafeAreaFrame: () => frame,
    initialWindowMetrics: { insets: inset, frame },
  };
});

jest.mock('react-native-screens', () => {
  const React = require('react');
  const { View } = require('react-native');
  const Pass = ({ children, ...props }) => React.createElement(View, props, children);
  return {
    enableScreens: jest.fn(),
    enableFreeze: jest.fn(),
    compatibilityFlags: { usesNewAndroidHeaderHeightImplementation: true },
    ScreenContainer: Pass,
    Screen: Pass,
    NativeScreen: Pass,
    NativeScreenContainer: Pass,
    ScreenStack: Pass,
    ScreenStackItem: Pass,
    ScreenStackHeaderConfig: () => null,
    ScreenStackHeaderBackButtonImage: () => null,
    ScreenStackHeaderRightView: Pass,
    ScreenStackHeaderLeftView: Pass,
    ScreenStackHeaderCenterView: Pass,
    ScreenStackHeaderSearchBarView: () => null,
  };
});

jest.mock('lucide-react-native', () => {
  const React = require('react');
  const { View } = require('react-native');
  return new Proxy(
    {},
    {
      get: () => props => React.createElement(View, props),
    },
  );
});

jest.mock('react-native-svg', () => {
  const React = require('react');
  const { View } = require('react-native');
  const MockSvg = props => React.createElement(View, props);
  return {
    __esModule: true,
    default: MockSvg,
    Svg: MockSvg,
    Circle: MockSvg,
    Line: MockSvg,
    Path: MockSvg,
    Rect: MockSvg,
    Text: MockSvg,
  };
});
