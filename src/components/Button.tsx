type Props = {
  children: React.ReactNode;
};

export default function Button({ children }: Props) {
  return (
    <button className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700">
      {children}
    </button>
  );
}
