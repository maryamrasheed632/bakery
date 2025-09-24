interface Props {
  id?: string;
  title: string;
  children: React.ReactNode;
}

export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} className="py-12">
      <h2 className="text-2xl font-bold mb-6 text-pink-700">{title}</h2>
      <div className="text-gray-700">{children}</div>
    </section>
  );
}
