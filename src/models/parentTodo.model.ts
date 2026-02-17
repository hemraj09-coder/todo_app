import mongoose from "mongoose";

const parentTodoSchema = new mongoose.Schema(
	{
		userId: {
			type: String,
			require:true
		},
		title: {
			type: String,
            require:true
		},
		Todos: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "todos",
			},
		],
	},
	{ timestamps: true },
);

const ParentTodo =
	mongoose.models.users || mongoose.model("parentTodos", parentTodoSchema);

export default ParentTodo;
