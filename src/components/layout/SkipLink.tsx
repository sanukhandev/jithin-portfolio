export function SkipLink(props: { label: string }) {
  return (
    <a href="#main-content" class="zk-skip-link">
      {props.label}
    </a>
  );
}
