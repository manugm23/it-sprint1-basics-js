test('17_public-class-fields-1: public class fields help us avoid .bind-ing everything', () => {
  class FakeReactComponent {
    constructor(props) {
      this.props = props
      this.setState = () => {} // només per diversió
    }
  }

  class MyComponent extends FakeReactComponent {
    
    // converteix això en un camp públic de classe perquè s'autolligui
    handleClick = ({target: {value}}) => {
      this.props.onClick(value)
    }
    render() {
      // coses estranyes de JSX aquí
    }
    // això és només perquè puguem provar coses
    testClick(value) {
      const fakeEvent = {target: {value}}
      this.handleClick(fakeEvent)
    }
  }
  let timesCalled = 0
  let lastCalledWith = null
  const onClick = (value) => {
    timesCalled++
    lastCalledWith = value
  }
  const myComponent = new MyComponent({onClick})
  myComponent.testClick('hello world')
  expect(timesCalled).toBe(1)
  expect(lastCalledWith).toBe('hello world')
})
