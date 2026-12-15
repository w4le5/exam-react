interface Props {
  src: string;
  alt: string;
  size?: number;
}

export function Avatar({ src, alt, size = 96 }: Props) {
  if (!src) {
    const initials = alt
      .split(' ')
      .map((p) => p[0] ?? '')
      .join('')
      .slice(0, 2)
      .toUpperCase();
    return (
      <div
        className="avatar avatar--empty"
        style={{ width: size, height: size, fontSize: size / 3 }}
      >
        {initials}
      </div>
    );
  }
  return (
    <img className="avatar" src={src} alt={alt} width={size} height={size} />
  );
}
