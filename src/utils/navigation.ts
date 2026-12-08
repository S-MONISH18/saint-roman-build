import { TabActions } from '@react-navigation/native';
import { DepartmentTab, RootStackParamList } from '../types';

export type MainTabName = 'Home' | 'Categories' | 'Explore' | 'Saved' | 'Profile';

interface MinimalNav {
  navigate: (...args: any[]) => void;
  dispatch: (action: any) => void;
  getState?: () => { type?: string; routeNames?: string[] } | undefined;
}

interface TabDispatcher {
  dispatch: (action: any) => void;
}

let navSequence = 0;
let activeTabDispatcher: TabDispatcher | null = null;

/**
 * Generates a monotonically increasing token so repeated navigations to the same
 * tab or department always trigger param updates inside nested navigators.
 */
export const nextNavToken = (): number => {
  navSequence += 1;
  return navSequence;
};

/**
 * Registers the active BottomTab navigator dispatcher mounted by MainTabs.
 */
export const registerTabDispatcher = (dispatcher: TabDispatcher | null) => {
  activeTabDispatcher = dispatcher;
};

const isInTabNavigator = (navigation: MinimalNav): boolean => {
  const state = navigation.getState?.();
  return state?.type === 'tab' || Boolean(state?.routeNames?.includes('Categories'));
};

/**
 * Navigates to a primary bottom tab while keeping the bottom tab bar intact.
 */
export const navigateToTab = (
  navigation: MinimalNav,
  tab: MainTabName,
  department?: DepartmentTab,
) => {
  const navToken = nextNavToken();
  const tabParams = department ? { department, navToken } : { navToken };

  if (isInTabNavigator(navigation)) {
    navigation.dispatch(TabActions.jumpTo(tab, tabParams));
    return;
  }

  if (activeTabDispatcher) {
    activeTabDispatcher.dispatch(TabActions.jumpTo(tab, tabParams));
    navigation.navigate('MainTabs');
    return;
  }

  const fallbackParams: RootStackParamList['MainTabs'] = {
    initialTab: tab,
    department,
    navToken,
  };
  navigation.navigate('MainTabs', fallbackParams);
};

/**
 * Navigates directly to a department segment (`OFFER`, `NEW IN`, `WOMEN`, `MEN`, `KIDS`)
 * inside the Categories tab so the bottom navigation bar remains visible.
 */
export const navigateToDepartment = (
  navigation: MinimalNav,
  department: DepartmentTab,
) => {
  navigateToTab(navigation, 'Categories', department);
};
