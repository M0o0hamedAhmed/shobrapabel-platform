import { useActionState } from "react";

function createPostAction(_perivousMessage: string, _formData: FormData) {
    const title = String(_formData.get('title') ?? "").trim();
    const content = String(_formData.get('content') ?? "").trim();

    if(typeof title !== "string" || title.trim() === "") {
        return "العنوان مطلوب.";
    }
    if(typeof content !== "string" || content.trim() === "") {
        return "المحتوى مطلوب.";
    }

    console.log(`Creating post. ${ title } -- ${ content }`);

    return "تم إنشاء المنشور بنجاح!";
}

function CreatePost() {
    const [state, formAction, isPending] = useActionState(createPostAction, "");
    return (
        <>
            <h1>إنشاء منشور جديد</h1>
            <form className="create-post-form" action={formAction} >
                <div className="form-group">
                    <label htmlFor="title">العنوان</label>
                    <input type="text" id="title" name="title" required />
                </div>
                <div className="form-group">
                    <label htmlFor="content">المحتوى</label>
                    <textarea id="content" name="content" rows={5} required></textarea>
                </div>
                <button type="submit" disabled={isPending}>
                    {isPending ? 'جاري الإنشاء...' : 'إنشاء المنشور'}
                </button>
                {state && <p className="form-message" role="status">{state}</p>}
            </form>
        </>
    )
}

export default CreatePost;