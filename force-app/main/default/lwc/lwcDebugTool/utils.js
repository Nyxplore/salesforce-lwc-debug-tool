import LightningModal from 'lightning/modal';

export function createComponentDef(element, options = {}) {
    const key = Object.keys(element)[0];
    const ctor = element[key];
    const isModal = ctor.prototype instanceof LightningModal;

    const {
        argument = '{}',
        channels = []
    } = options;

    if (isModal) {
        return {
            name: key,
            argument,
            payload: '{}',
            isModal,
            ctor
        };
    }

    return {
        name: key,
        ctor,
        channels: channels.map((ch) => {
            const chKey = Object.keys(ch.channel)[0];
            return {
                name: chKey,
                channel: ch.channel[chKey],
                payload: ch.payload || '{}'
            };
        })
    };
}