import {useRef} from 'react'
import { Modal } from 'bootstrap'

// 登録ボタン（管理画面登録）
function CreateButton({createYes}) {

    const modalRef = useRef()

    const handleShowModal = () => {
       const modalEl = modalRef.current
       if (modalEl) {
           const modal = Modal.getOrCreateInstance(modalEl)
           modal.show()
       }
    }

    const handleCloseModal = () => {
        const modalEl = modalRef.current
        if (modalEl) {
            const modal = Modal.getInstance(modalEl)
            modal?.hide()
        }
    }

    const clickCreateYes = async () => {
        await createYes()
        // モーダルを閉じるだけにしておく
        handleCloseModal()
    }

    return (
        <div>
            <button type="button" id="create" className="btn btn-sm manage_theme" onClick={() => handleShowModal()} >登録</button>

            <div
                id="updModal"
                className="modal fade"
                ref={modalRef}
                tabIndex="-1"
                aria-labelledby="exampleModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="exampleModalLabel">登録</h5>
                        </div>
                        <div className="modal-body">
                            登録します。よろしいですか？
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-primary" onClick={() => clickCreateYes()}>はい</button>
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal" onClick={() => handleCloseModal()}>いいえ</button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default CreateButton
