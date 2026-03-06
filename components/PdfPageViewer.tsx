export default function PdfPageViewer({ src, title }: { src: string; title: string }) {
  return (
    <main className="desktop-frame">
      <div className="page-image-wrap">
        <img src={src} alt={title} className="page-image" />
      </div>
      <div className="hint">Desktop-faithful PDF build<br />Change the URL to open other pages</div>
    </main>
  );
}
