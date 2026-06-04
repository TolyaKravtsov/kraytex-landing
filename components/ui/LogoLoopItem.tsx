"use client";

export type ImageLogoItem = {
  src: string;
  alt?: string;
  href?: string;
  title?: string;
};
export type NodeLogoItem = {
  node: React.ReactNode;
  href?: string;
  ariaLabel?: string;
  title?: string;
};
export type LogoItem = ImageLogoItem | NodeLogoItem;

interface LogoLoopItemProps {
  item: LogoItem;
  itemKey: string;
  renderItem?: (item: LogoItem, key: string) => React.ReactNode;
}

export function LogoLoopItem({ item, itemKey, renderItem }: LogoLoopItemProps) {
  if (renderItem) {
    return (
      <li className="logoloop__item" role="listitem">
        {renderItem(item, itemKey)}
      </li>
    );
  }

  const isNode = "node" in item;
  const content = isNode ? (
    <span className="logoloop__node" aria-hidden={!!item.href && !(item as NodeLogoItem).ariaLabel}>
      {(item as NodeLogoItem).node}
    </span>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={(item as ImageLogoItem).src}
      alt={(item as ImageLogoItem).alt ?? ""}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );

  const itemLabel = isNode
    ? ((item as NodeLogoItem).ariaLabel ?? item.title)
    : ((item as ImageLogoItem).alt ?? item.title);

  const inner = item.href ? (
    <a
      className="logoloop__link"
      href={item.href}
      aria-label={itemLabel || "logo link"}
      target="_blank"
      rel="noreferrer noopener"
    >
      {content}
    </a>
  ) : (
    content
  );

  return (
    <li className="logoloop__item" role="listitem">
      {inner}
    </li>
  );
}
