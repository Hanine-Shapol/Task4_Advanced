import { useNavigate } from "react-router-dom";
import { IoCloudUploadOutline } from "react-icons/io5";
import type { FormProps, inputItem } from "../../interfaces";
import styles from "./Registerform.module.css";
import { useRef, useState, type FormEvent, type ChangeEvent } from "react";

const Registerform = ({ logo, title, description, inputs, submitBTN, variant, setdata, navigation }: FormProps) => {
  const [preview, setPreview] = useState<string | null>(null);

  const data = useRef<Record<string, string | File>>({});
  const navigate = useNavigate();
  const safeInputs: inputItem[] = inputs || [];

  const sendData = (event: FormEvent) => {
    event.preventDefault();
    setdata(data.current);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>, name: string) => {
    const file = e.target.files?.[0];
    if (file) {
      data.current[name] = file;
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <form 
      className={`${styles.formContainer} ${variant ? styles[variant] : ''} ${(variant === 'add' || variant === 'edit') ? styles.productForm : ''}`} 
      onSubmit={sendData}>
      
      <div className={styles.formHeader}>
        {logo && <img src={logo} className={styles.logoImg} alt="logo" />}
        <h1 className={styles.title}>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      
      <div className={styles.gridContainer}>
        {safeInputs.map((input, index) => {
          if (input.type === "file") {
            return (
              <label key={index} htmlFor={input.name} className={styles.customUploadBox}>
                {preview ? (
                  <img src={preview} className={styles.previewImage} alt="preview" />
                ) : (
                  <div className={styles.iconContainer}>
                    <IoCloudUploadOutline className={styles.Cloud} />
                  </div>
                )}
                <input 
                  id={input.name} 
                  type="file" 
                  className={styles.hiddenInput} 
                  onChange={(e) => handleFileChange(e, input.name)} 
                />
              </label>
            );
          }
          return (
            <div key={index} className={variant === 'login' ? '' : (index === 2 ? styles.colFull : '')}>
              <input
                type={input.type}
                placeholder={input.placeholder}
                className={styles.input}
                defaultValue={input.value || ""}
                onChange={(e) => { data.current[input.name] = e.target.value; }}
                required
              />
            </div>
          );
        })}
      </div>

      <div className={styles.formFooter}>
        <button type="submit" className={styles.Submit}>{submitBTN}</button>
        {navigation && (
          <p className={styles.footerText}>{navigation.text} 
            <span className={styles.navigateLink} onClick={() => navigate(navigation.path)}>{navigation.link}</span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Registerform;