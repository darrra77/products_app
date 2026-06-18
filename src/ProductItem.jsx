import './ProductItem.css'

export default function ProductItem(
    {
                                        id,
                                        name,
                                        price,
                                        count,
                                        onIncrement,
                                        onDecrement,
                                        onDelete,
    }
    )

{
    return (
        <article
            className="product-item"
            onDoubleClick={() => onDelete(id)}
        >
            <h2 className="product-item__name">{name}</h2>
            <p className="product-item__price">Price: {price}</p>
            <div
                className="product-item__controls"
                onDoubleClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    className="product-item__btn"
                    aria-label="Уменьшить количество"
                    onClick={(e) =>
                    {
                        e.stopPropagation()
                        onDecrement(id)
                    }
                }
                >
                    −
                </button>
                <span className="product-item__count">{count}</span>
                <button
                    type="button"
                    className="product-item__btn"
                    aria-label="Увеличить количество"
                    onClick={
                    (e) => {
                        e.stopPropagation()
                        onIncrement(id)
                    }
                }
                >
                    +
                </button>
            </div>
        </article>
    )
}
