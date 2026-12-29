/** Takes the place of the widget until the real one is ready. */
export function WidgetPlaceholder({ loading }: { loading: boolean }) {
  if (loading) {
    return (
      <div className="placeholder loading">
        <div
          className="spinner"
          role="status"
          aria-label="Loading the widget"
        />
      </div>
    );
  }

  return (
    <div className="placeholder">
      <p>The widget appears here when you paste an address.</p>
      <div className="row" />
      <div className="row" />
      <div className="row" />
    </div>
  );
}
