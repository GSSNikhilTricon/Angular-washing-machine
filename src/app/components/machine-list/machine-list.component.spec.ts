import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MachineCardComponent } from '../machine-card/machine-card.component';
import { CardStyleDirective } from '../../directives/card-style.directive';
import { Component } from '@angular/core';
import { Machine } from '../../models/machine.model';
import { By } from '@angular/platform-browser';

// Host to capture outputs
@Component({
  template: `<app-machine-card
               [machine]="machine"
               (reserve)="onReserve($event)"
               (skip)="onSkip($event)">
             </app-machine-card>`
})
class TestHostComponent {
  machine: Machine = { id: 1, name: 'Machine 1', status: 'free', queue: [] };
  reserveCalled?: number;
  skipCalled?: number;

  onReserve(id: number) { this.reserveCalled = id; }
  onSkip(id: number) { this.skipCalled = id; }
}

describe('MachineCardComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MachineCardComponent, CardStyleDirective, TestHostComponent]
    });

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(host).toBeTruthy();
  });

  it('should emit reserve event when Reserve button clicked', () => {
    host.machine.status = 'free';       // make sure reserve button is visible
    fixture.detectChanges();

    const reserveBtn = fixture.debugElement.query(By.css('button.primary'));
    expect(reserveBtn).toBeTruthy();    // sanity check
    reserveBtn.nativeElement.click();

    expect(host.reserveCalled).toBe(host.machine.id);
  });

  it('should emit skip event when Skip button clicked', () => {
    host.machine.status = 'busy';             // make sure skip button is visible
    host.machine.currentUser = 'Alice'; 
    fixture.detectChanges();

    const skipBtn = fixture.debugElement.query(By.css('button.skip'));
    expect(skipBtn).toBeTruthy();       // sanity check
    skipBtn.nativeElement.click();

    expect(host.skipCalled).toBe(host.machine.id);
  });
});
