export const metadata = {
  title: {
    default: "Hotel The Grace CMS",
    template: "%s | Hotel The Grace CMS",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({ children }) {
  return <>{children}</>;
}
