type Props = {
  children: React.ReactNode;
};

export default function MyAlert({ children }: Props) {
  return (
    <div
      style={{
        padding: '1rem',
        backgroundColor: '#f5f5f5',
        borderLeft: '4px solid #333',
        margin: '1rem 0',
      }}
    >
      {children}
    </div>
  );
}
