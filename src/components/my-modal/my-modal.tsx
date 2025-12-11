import { Component, h } from '@stencil/core';

@Component({
  tag: 'my-modal',
  styleUrl: 'my-modal.css',
  shadow: true,
})
export class MyModal {
  render() {
    return (
      <my-component first="Stencil" middle="'Don't call me a framework'" last="JS" button={false}></my-component>
    );
  }
}
