import { ReplicaHeader, ReplicaFooter, ReplicaStoreBar } from '../../components/index.js';

export default {
  title: 'Replica (hp.com today)',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'hp.com as it was on 30 Nov 2026, kept for before/after comparison with the redesign components.' } },
  },
};

export const Header = {
  name: 'Replica / Header',
  render: (args) => ReplicaHeader(args),
  argTypes: { size: { control: 'inline-radio', options: ['desktop', 'tablet', 'mobile'] } },
  args: { size: 'desktop' },
};

export const Footer = {
  name: 'Replica / Footer',
  render: () => ReplicaFooter(),
};

export const StoreBar = {
  name: 'Replica / Store bar',
  render: (args) => ReplicaStoreBar(args),
  args: { hours: 18, minutes: 27, seconds: 2, live: true },
};
