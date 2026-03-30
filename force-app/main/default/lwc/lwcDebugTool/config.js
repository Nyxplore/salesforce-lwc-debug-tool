import { createComponentDef } from './utils.js';
import SAMPLEMESSAGECHANNEL from '@salesforce/messageChannel/SampleMessageChannel__c';
import DEVModel1 from 'c/modal1';
import DEVElement1 from 'c/element1';
import DEVModel2 from 'c/modal2';
import DEVElement2 from 'c/element2';

export default {
    config1: [
        createComponentDef(
            { DEVModel1 },
            {
                argument: '{ "size":"medium" }'
            }
        ),
        createComponentDef(
            { DEVElement1 },
            {
                channels: [
                    {
                        channel: { SAMPLEMESSAGECHANNEL },
                        payload: '{ "recordId":null }'
                    }
                ]
            }
        )
    ],
    config2: [
        createComponentDef({ DEVModel2 }),
        createComponentDef({ DEVElement2 })
    ]
};