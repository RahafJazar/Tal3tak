import { isPlatformBrowser } from '@angular/common';
import { Inject, inject, PLATFORM_ID, Service } from '@angular/core';

@Service()
export class FlowbiteService {
    private platform = inject(PLATFORM_ID);
    loadFlowbite(callback: (flowbite: any) => void) {
        if (isPlatformBrowser(this.platform)) {
            import('flowbite').then(flowbite_ => callback(flowbite_))
        }

    }

}
