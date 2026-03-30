import { LightningElement, api, wire } from 'lwc';
import {
    publish,
    subscribe,
    unsubscribe,
    MessageContext,
    APPLICATION_SCOPE
} from 'lightning/messageService';

export default class LwcDebugToolBoundary extends LightningElement {
    @wire(MessageContext)
    messageContext;

    @api name;
    @api ctor;
    @api channels = [];

    subscriptions = new Map();
    channelStates = [];
    errorMessage;
    errorStack;

    connectedCallback() {
        this.channelStates = (this.channels || []).map((ch, index) => ({
            name: ch.name,
            channel: ch.channel,
            payload: ch.payload || '{}',
            logs: ch.logs || '[]'
        }));

        this.channelStates.forEach((ch) => {
            const sub = subscribe(
                this.messageContext,
                ch.channel,
                (message) => {
                    try {
                        const key = ch.name;
                        this.channelStates = this.channelStates.map((item) => {
                            if (item.name !== key) {
                                return item;
                            }

                            const logs = JSON.parse(item.logs || '[]');

                            return {
                                ...item,
                                logs: JSON.stringify([
                                    { id: Date.now(), message: message },
                                    ...logs
                                ], null, 2)
                            };
                        });
                    } catch (e) {
                        this.errorMessage = e.message;
                    }
                },
                { scope: APPLICATION_SCOPE }
            );
            this.subscriptions.set(ch.name, sub);
        });
    }

    disconnectedCallback() {
        this.subscriptions.forEach((sub) => unsubscribe(sub));
        this.subscriptions.clear();
    }

    errorCallback(error, stack) {
        this.errorMessage = error?.message || 'component error';
        this.errorStack = stack;
        console.error(`[${this.name}]`, error, stack);
    }

    handleChange(event) {
        const index = Number(event.target.dataset.index);
        const value = event.target.value;

        this.channelStates = this.channelStates.map((ch, i) => {
            if (i !== index) {
                return ch;
            }

            return {
                ...ch,
                payload: value
            };
        });
    }

    handlePublish(event) {
        const index = Number(event.target.dataset.index);
        const ch = this.channelStates[index];

        let payload;
        try {
            payload = JSON.parse(ch.payload || '{}');
        } catch (e) {
            this.channelStates = this.channelStates.map((item, i) => {
                if (i !== index) {
                    return item;
                }
                 const logs = JSON.parse(item.logs || '[]');
                return {
                    ...item,
                    logs: JSON.stringify([
                        { id: Date.now(), message: `JSONエラー: ${e.message}` },
                        ...logs
                    ], null, 2)
                };
            });
            return;
        }

        publish(this.messageContext, ch.channel, payload);
    }
}