function Button(props) {
  return (
    <div {...props} className="bg-slate-400 p-2 rounded-md text-white">
      {props.children}
    </div>
  );
}
export default Button;
