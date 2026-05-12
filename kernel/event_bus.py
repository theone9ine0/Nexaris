class EventBus:
    def __init__(self):
        self.subscribers = []

    def subscribe(self, fn):
        """Register a listener function"""
        self.subscribers.append(fn)

    def unsubscribe(self, fn):
        if fn in self.subscribers:
            self.subscribers.remove(fn)

    def emit(self, event: dict):
        """
        Broadcast event to all subscribers
        """
        for fn in list(self.subscribers):
            try:
                fn(event)
            except Exception as e:
                # fail silently so system doesn't crash
                print(f"[EventBus Error]: {e}")