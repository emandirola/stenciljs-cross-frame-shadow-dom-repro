import { Component, Host, Prop, h, render } from '@stencil/core';
import { format } from '../../utils/utils';

@Component({
  tag: 'my-component',
  styleUrl: 'my-component.css',
  shadow: true,
})
export class MyComponent {
  /**
   * The first name
   */
  @Prop() first: string;

  /**
   * The middle name
   */
  @Prop() middle: string;

  /**
   * The last name
   */
  @Prop() last: string;

  @Prop() button: boolean = true;

  private getText(): string {
    return format(this.first, this.middle, this.last);
  }

  openModal() {
    render(<my-modal />, top.document.body);
  }

  render() {
    return <Host>
      <div>Hello, World! I'm {this.getText()}</div>
      {this.button && <button onClick={this.openModal}>Open modal</button>}
    </Host>;
  }
}
