/// <reference types="@modue/plugin-types/ui" />
import './label.css';

interface Props{
    text: string;
    fontsize: number;
    textcolor: string;
}

type Emit = (event: string, data?: unknown) => void;

export default function mount(root: HTMLElement, emit: Emit): (props: Props) => void {
  return (props) =>
    render(
      root,
      <div className="button-widget">
        <button className="button" style={{ fontSize: props.fontsize + 'px', color: props.textcolor }}>
          {props.text}
        </button>
      </div>
    );
}