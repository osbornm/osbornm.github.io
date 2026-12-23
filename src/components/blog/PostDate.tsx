export default function PostDate({ date }: { date: string }) {
  const published = new Date(date);
  return (
    <time className="eyebrow" dateTime={date}>
      {published.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      })}
    </time>
  );
}
