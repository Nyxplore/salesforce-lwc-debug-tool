import { LightningElement, api } from 'lwc';
import config from './config.js'

export default class LwcDebugTool extends LightningElement {

    @api configName;
    @api sectionName;

    lwcObj = [];
    errorMessage;

    connectedCallback(){
        try{
            const conf = config[this.configName];
            if (!conf) {
                throw new Error(`config not found: ${this.configName}`);
            }
            this.lwcObj = conf;
        }catch(e){
            this.errorMessage = e;
        }
    }

    onChange(event){
        const key  = event.target.dataset.key;
        const value = event.target.value;
        console.log(key, value);
        const vm = this.lwcObj.find(x => x.name === key);
        if(vm){
            vm.argument = value;
        }
    }

    async openModal(event) {
        const { key } = event.target.dataset;
        const vm = this.lwcObj.find(x => x.name === key);
        const modal = vm.ctor;
        if (modal && modal.open) {
            try{
                const payload = await modal.open(JSON.parse(vm.argument));
                console.log('Modal closed with payload:', payload);
                vm.payload = JSON.stringify(payload, null, 2);
            }catch(e){
                vm.error = e;
                console.error(e);
            }
            this.lwcObj = [...this.lwcObj];
        }
    }
}