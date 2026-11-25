import { Component, Inject, inject, OnInit } from '@angular/core';
import { FlowbiteService } from '../../../../core/services/Flowbite/flowbite-service.service';
import { initFlowbite } from 'flowbite';


@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent implements OnInit {

  private readonly flowbiteService = inject(FlowbiteService);
  ngOnInit(): void {
    this.flowbiteInit()
  }

  private flowbiteInit() {
    this.flowbiteService.loadFlowbite((flow) => initFlowbite())
  }

}
