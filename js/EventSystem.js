class EventSystem {
    constructor() {
        this.listeners = {}; // { eventName: [callback, ...] }
    }

    // Subscribe to an event
    on(eventName, callback) {
        if (!this.listeners[eventName]) {
            this.listeners[eventName] = [];
        }
        this.listeners[eventName].push(callback);
        // Return a function to unsubscribe easily
        return () => this.off(eventName, callback);
    }

    // Unsubscribe from an event
    off(eventName, callback) {
        if (!this.listeners[eventName]) return;
        this.listeners[eventName] = this.listeners[eventName].filter(cb => cb !== callback);
    }

    // Emit an event to all subscribers
    emit(eventName, data) {
        if (!this.listeners[eventName]) return;
        for (const cb of this.listeners[eventName]) {
            cb(data);
        }
    }
}
