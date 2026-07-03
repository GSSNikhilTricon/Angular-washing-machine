import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardStyleDirective } from './card-style.directive';

@Component({
  template: `
    <div appCard [status]="status">Test Card</div>
  `
})
class TestHostComponent {
  status: 'free' | 'busy' | undefined = undefined;
}

describe('CardStyleDirective', () => {

  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;
  let card: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CardStyleDirective, TestHostComponent]
    });

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();

    card = fixture.nativeElement.querySelector('div');
  });

  it('should apply base styles on init', () => {
    const styles = getComputedStyle(card);

    expect(styles.padding).toBe('16px');
    expect(styles.borderRadius).toBe('10px');
    expect(styles.backgroundColor).toBe('rgb(255, 255, 255)'); // #fff
    expect(styles.boxShadow).toContain('0px 2px 10px');
  });

  it('should apply free styles', () => {
    host.status = 'free';
    fixture.detectChanges();

    const styles = getComputedStyle(card);

    expect(styles.backgroundColor).toBe('rgb(233, 255, 233)'); // #e9ffe9
    expect(styles.borderLeftColor).toBe('rgb(76, 175, 80)'); // #4CAF50
  });

  it('should apply busy styles', () => {
    host.status = 'busy';
    fixture.detectChanges();

    const styles = getComputedStyle(card);

    expect(styles.backgroundColor).toBe('rgb(255, 233, 233)'); // #ffe9e9
    expect(styles.borderLeftColor).toBe('rgb(255, 82, 82)'); // #ff5252
  });

  it('should change shadow on hover', () => {
    card.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();

    const styles = getComputedStyle(card);

    expect(styles.boxShadow).toContain('4px'); // 0 4px 14px ...

    card.dispatchEvent(new Event('mouseleave'));
    fixture.detectChanges();

    const stylesLeave = getComputedStyle(card);

    expect(stylesLeave.boxShadow).toContain('4px'); // 0 2px 10px ...
  });

});
