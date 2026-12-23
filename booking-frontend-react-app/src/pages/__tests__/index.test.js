import React from 'react';
import renderer from 'react-test-renderer';
import Index from '..';
import MDayPicker from '../../components/MDayPicker';

jest.mock('umi', () => ({
  Link: ({ to, children }) => <a href={to}>{children}</a>,
}));

describe('Page: index', () => {
  it('shows the date picker and a link to the properties page', () => {
    const { root } = renderer.create(<Index />);
    expect(root.findAllByType(MDayPicker).length).toBe(1);
    const link = root.findByProps({ href: '/properties' });
    expect(link.children).toEqual(['Select dates and go to Properties']);
  });
});
