"""notice table and message_log.notice_id (DCR-032)

Revision ID: b3d5f7a9c1e2
Revises: a8e2b6d0f4c7
Create Date: 2026-11-30 10:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


# revision identifiers, used by Alembic.
revision: str = 'b3d5f7a9c1e2'
down_revision: Union[str, Sequence[str], None] = 'a8e2b6d0f4c7'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.create_table(
        'notice',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('campus_id', sa.Integer(), nullable=False),
        sa.Column('author_id', sa.Integer(), nullable=False),
        sa.Column('scope', sa.Enum('class', 'campus', 'custom', name='notice_scope', native_enum=False), nullable=False),
        sa.Column('detail', postgresql.JSONB(), nullable=False),
        sa.Column('kinds', postgresql.JSONB(), nullable=False),
        sa.Column('body', sa.Text(), nullable=False),
        sa.Column('task_id', sa.Integer(), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.ForeignKeyConstraint(['campus_id'], ['campus.id'], name=op.f('fk_notice_campus_id')),
        sa.ForeignKeyConstraint(['author_id'], ['app_user.id'], name=op.f('fk_notice_author_id')),
        sa.PrimaryKeyConstraint('id', name=op.f('pk_notice')),
    )
    op.create_index(op.f('ix_notice_campus_id'), 'notice', ['campus_id'])
    op.add_column('message_log', sa.Column('notice_id', sa.Integer(), nullable=True))
    op.create_foreign_key(op.f('fk_message_log_notice_id'), 'message_log', 'notice', ['notice_id'], ['id'])
    op.create_index(op.f('ix_message_log_notice_id'), 'message_log', ['notice_id'])


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_index(op.f('ix_message_log_notice_id'), table_name='message_log')
    op.drop_constraint(op.f('fk_message_log_notice_id'), 'message_log', type_='foreignkey')
    op.drop_column('message_log', 'notice_id')
    op.drop_index(op.f('ix_notice_campus_id'), table_name='notice')
    op.drop_table('notice')
