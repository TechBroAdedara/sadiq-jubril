"""seed ticket categories

Revision ID: 8614f3542095
Revises: dc2679a55a03
Create Date: 2026-06-23 19:34:25.747119

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.sql import table, column


# revision identifiers, used by Alembic.
revision: str = '8614f3542095'
down_revision: Union[str, Sequence[str], None] = 'dc2679a55a03'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


# Lightweight table representation for bulk insert/delete —
# avoids importing the ORM model directly into a migration.
categories_table = table(
    "categories",
    column("id", sa.Integer),
    column("name", sa.String),
)

DEFAULT_CATEGORIES = [
    "Academic",
    "Hostel / Accommodation",
    "ICT / Technical",
    "Administrative",
    "Facilities / Maintenance",
    "Financial",
    "Health and Welfare",
    "Security",
    "Library",
    "Other",
]


def upgrade() -> None:
    """Upgrade schema."""
    op.bulk_insert(
        categories_table,
        [{"name": name} for name in DEFAULT_CATEGORIES],
    )


def downgrade() -> None:
    """Downgrade schema."""
    op.execute(
        categories_table.delete().where(
            categories_table.c.name.in_(DEFAULT_CATEGORIES)
        )
    )