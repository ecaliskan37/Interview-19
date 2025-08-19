const CustomBlur = ({ img, set, blurValue }) => {
  return (
    <div>
      <label>
        Blur için kaydırın
        <input
          name="height"
          value={blurValue}
          onChange={(e) => set(e.target.value)}
          type="range"
          min="0"
          max="150"
          step="10"
        />
      </label>
    </div>
  )
}
export default CustomBlur
